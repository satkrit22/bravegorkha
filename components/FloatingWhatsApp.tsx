import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Hello Brave Gorkha, I would like to enquire about opportunities in Cyprus.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Brave Gorkha on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1FA855] text-white shadow-lg transition hover:scale-105 hover:bg-[#178a45]"
    >
      <MessageCircle className="h-7 w-7" aria-hidden />
    </a>
  );
}
