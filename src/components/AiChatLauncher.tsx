import { MessageSquare } from "lucide-react";

export function AiChatLauncher({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="glass fixed right-4 bottom-24 z-40 flex size-12 items-center justify-center rounded-full text-aurora-1 shadow-lg transition-transform hover:scale-110 lg:bottom-5 lg:right-72"
      aria-label="Open AI Chat"
    >
      <MessageSquare className="size-6" />
    </button>
  );
}
