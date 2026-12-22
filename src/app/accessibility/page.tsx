import { PageHero } from "@/components/layout/PageHero";
import { Accessibility } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHero title="Accessibility" description="Options to make the directory easier to use." icon={Accessibility} back={{ href: "/", label: "Home" }} />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16 text-slate-900">
        <div className="space-y-4 leading-relaxed">
          <p>We want Only For Seniors to be usable by older adults and people with disabilities.</p>
          <h2 className="text-2xl font-semibold">Available options</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Use Text size in the header to choose a larger or smaller display size.</li>
            <li>Use Read aloud in the header to listen to page text. You can pause, resume or stop. Voice availability depends on your browser and device.</li>
            <li>Use the skip link to reach the main content with a keyboard.</li>
            <li>Browser zoom, keyboard navigation and screen readers remain available.</li>
          </ul>
          <h2 className="text-2xl font-semibold">Tell us about a barrier</h2>
          <p>If something is difficult to use, please <Link href="/contact/" className="font-semibold text-blue-800 underline">contact us</Link> or email hello@onlyforseniors.ca with the page and a description of the problem.</p>
          <p>We are continuing to improve accessibility and welcome feedback.</p>
        </div>
      </div>
    </div>
  );
}
