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

export function ReadAloud() {
  const pathname = usePathname();
  const [playback, setPlayback] = useState<Playback>("idle");
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const generation = useRef(0);
  const speaking = useRef<SpeechSynthesisUtterance | null>(null);
  const startTimer = useRef<number | undefined>(undefined);
  const supported = useRef(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    supported.current = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
    return () => {
      generation.current++;
      window.clearTimeout(startTimer.current);
      if (supported.current) window.speechSynthesis.cancel();
      speaking.current = null;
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
    window.clearTimeout(startTimer.current);
    if (supported.current) window.speechSynthesis.cancel();
    speaking.current = null;
    setPlayback("idle");
    setMessage("Reading stopped.");
  }

  function start() {
    if (!supported.current) {
      setMessage("Read aloud is unavailable in this browser. You can use your device's screen reader.");
      return;
    }
    const text = pageText();
    if (!text) {
      setMessage("There is no page text to read yet.");
      return;
    }
    const current = ++generation.current;
    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) synth.cancel();
    if (synth.paused) synth.resume();
    setPlayback("reading");
    setMessage("Starting speech.");
    // Speak directly inside the button gesture, which mobile browsers require.
    // Keep the utterance alive until playback ends.
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = synth.getVoices();
    const voice = voices.find((v) => v.lang.replace("_", "-").toLowerCase() === "en-ca" && v.default)
      ?? voices.find((v) => v.lang.replace("_", "-").toLowerCase() === "en-ca")
      ?? voices.find((v) => v.default && /^en\b/i.test(v.lang))
      ?? voices.find((v) => /^en\b/i.test(v.lang));
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang ?? "en-US";
    utterance.rate = 0.9;
    utterance.onstart = () => {
      if (generation.current !== current) return;
      window.clearTimeout(startTimer.current);
      setMessage("Reading page.");
    };
    utterance.onend = () => {
      if (generation.current !== current) return;
      window.clearTimeout(startTimer.current);
      speaking.current = null;
      setPlayback("idle");
      setMessage("Finished reading.");
    };
    utterance.onerror = () => {
      if (generation.current !== current) return;
      window.clearTimeout(startTimer.current);
      speaking.current = null;
      setPlayback("idle");
      setMessage("Speech could not start. Check your device's text-to-speech settings and try again.");
    };
    speaking.current = utterance;
    try {
      startTimer.current = window.setTimeout(() => {
        if (generation.current !== current) return;
        generation.current++;
        synth.cancel();
        speaking.current = null;
        setPlayback("idle");
        setMessage("Speech did not start. Check your device's text-to-speech settings or try another browser.");
      }, 8000);
      synth.speak(utterance);
    } catch {
      window.clearTimeout(startTimer.current);
      speaking.current = null;
      setPlayback("idle");
      setMessage("Speech could not start on this device.");
    }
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
    <div ref={wrapper} className="read-aloud-control relative">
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
          className="read-aloud-panel absolute right-0 top-full z-40 mt-1 rounded-xl border-2 border-slate-800 bg-white p-4 text-slate-900 shadow-lg"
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
          <button type="button" className="read-aloud-close" onClick={() => { setOpen(false); trigger.current?.focus(); }}>Close controls</button>
        </div>
      )}
      {!open && playback !== "idle" && (
        <span className="sr-only" role="status">Read aloud is {playback}. Open the controls to pause or stop.</span>
      )}
    </div>
  );
}
