import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppFab() {
  return (
    <a
      href={waLink("Hi, I need a quote.")}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="wa-pulse fixed bottom-6 right-6 z-50 flex h-15 w-15 items-center justify-center rounded-full bg-accent text-on-accent shadow-lg transition-transform hover:scale-110 active:scale-95"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
