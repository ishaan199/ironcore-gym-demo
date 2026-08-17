import { MessageSquare } from "lucide-react";

export default function WhatsAppButton() {
  const phone = "+919876543210";
  const message =
    "Hi! I'm interested in joining IronCore Gym. Can you share details about plans and free trial passes?";
  const url = `https://wa.me/${phone.replace(
    /[^0-9]/g,
    ""
  )}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BD5A] text-white p-3.5 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center gap-2"
    >
      <MessageSquare className="h-6 w-6" />
      <span className="hidden sm:inline font-heading text-sm font-semibold uppercase tracking-wider pr-1">
        WhatsApp Us
      </span>
    </a>
  );
}
