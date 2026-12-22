"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Volume2, Pause, Play, Square } from "lucide-react";

type Playback = "idle" | "reading" | "paused";

function pageText() {
  const main = document.getElementById("main-content");
  if (!main) return "";
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest("button, input, select, textarea, script, style, [hidden], [aria-hidden='true'], [data-no-read-aloud]")) {
        return NodeFilter.FILTER_REJECT;
      }
      const style = window.getComputedStyle(parent);
      if (!parent.getClientRects().length || style.visibility === "hidden" || style.display === "none") {
        return NodeFilter.FILTER_REJECT;
      }
      return node.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const parts: string[] = [];
  while (walker.nextNode()) parts.push(walker.currentNode.textContent!.trim());
  return parts.join(" ").replace(/\s+/g, " ");
}

function speechChunks(text: string) {
  const words = text.split(/\s+/);
  const chunks: string[] = [];
  let chunk = "";
  for (const word of words) {
    if (chunk && chunk.length + word.length > 200) {
      chunks.push(chunk);
      chunk = "";
    }
    chunk += (chunk ? " " : "") + word;
  }
  if (chunk) chunks.push(chunk);
  return chunks;
}

export function ReadAloud() {
  const pathname = usePathname();
  const [playback, setPlayback] = useState<Playback>("idle");
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const generation = useRef(0);
  const supported = useRef(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    supported.current = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
    return () => {
      generation.current++;
      if (supported.current) window.speechSynthesis.cancel();
    };
  }, [pathname]);

  useEffect(() => {
    setPlayback("idle");
    setOpen(false);
    setMessage("");
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function stop() {
    generation.current++;
    if (supported.current) window.speechSynthesis.cancel();
    setPlayback("idle");
    setMessage("Reading stopped.");
  }

  function start() {
    if (!supported.current) {
      setMessage("Read aloud is unavailable in this browser. You can use your device's screen reader.");
      return;
    }
    const chunks = speechChunks(pageText());
    if (!chunks.length) {
      setMessage("There is no page text to read yet.");
      return;
    }
    const current = ++generation.current;
    window.speechSynthesis.cancel();
    setPlayback("reading");
    setMessage("Reading page.");
    let index = 0;
    function next() {
      if (generation.current !== current) return;
      if (index >= chunks.length) {
        setPlayback("idle");
        setMessage("Finished reading.");
        return;
      }
      const utterance = new SpeechSynthesisUtterance(chunks[index++]);
      utterance.lang = "en-CA";
      utterance.rate = 0.9;
      utterance.onend = next;
      utterance.onerror = () => {
        if (generation.current !== current) return;
        setPlayback("idle");
        setMessage("Reading could not continue. Please try again.");
      };
      window.speechSynthesis.speak(utterance);
    }
    next();
  }

  function togglePause() {
    if (playback === "reading") {
      window.speechSynthesis.pause();
      setPlayback("paused");
      setMessage("Reading paused.");
    } else if (playback === "paused") {
      window.speechSynthesis.resume();
      setPlayback("reading");
      setMessage("Reading resumed.");
    }
  }

  return (
    <div ref={wrapper} className="relative" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
    }}>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        onClick={() => {
          setOpen(!open);
          if (!open && !supported.current) {
            setMessage("Read aloud is unavailable in this browser. You can use your device's screen reader.");
          }
        }}
        className="inline-flex min-h-touch items-center gap-2 whitespace-nowrap rounded-lg px-2 font-semibold text-slate-900 hover:bg-blue-50"
      >
        <Volume2 size={21} aria-hidden="true" />
        <span>Read aloud</span>
      </button>
      {open && (
        <div
          role="group"
          aria-label="Read aloud controls"
          className="absolute right-0 top-full z-40 mt-1 w-64 max-w-[85vw] rounded-xl border-2 border-slate-800 bg-white p-4 text-slate-900 shadow-lg"
          onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}
        >
          <p className="mb-3 font-bold">Read this page</p>
          <div className="flex flex-wrap gap-2">
            {playback === "idle" ? (
              <button type="button" onClick={start} className="read-aloud-action"><Play size={18} /> Start</button>
            ) : (
              <>
                <button type="button" onClick={togglePause} className="read-aloud-action">
                  {playback === "paused" ? <><Play size={18} /> Resume</> : <><Pause size={18} /> Pause</>}
                </button>
                <button type="button" onClick={stop} className="read-aloud-action"><Square size={18} /> Stop</button>
              </>
            )}
          </div>
          <p role="status" className="mt-3 text-sm text-slate-600">{message}</p>
        </div>
      )}
      {!open && playback !== "idle" && (
        <span className="sr-only" role="status">Read aloud is {playback}. Open the controls to pause or stop.</span>
      )}
    </div>
  );
}
