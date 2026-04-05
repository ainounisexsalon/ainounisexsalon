import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";
import type { MenuOption } from "./chatbotData";

export interface ChatMessage {
  from: "bot" | "user";
  text: string;
  options?: MenuOption[];
  stepLabel?: string;
}

interface ChatMessageBubbleProps {
  msg: ChatMessage;
}

export const ChatMessageBubble = ({ msg }: ChatMessageBubbleProps) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={`flex gap-2 ${msg.from === "user" ? "justify-end" : "justify-start"}`}
  >
    {msg.from === "bot" && (
      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
        <Bot size={14} className="text-primary" />
      </div>
    )}
    <div className="max-w-[80%] flex flex-col gap-1">
      {msg.from === "bot" && msg.stepLabel && (
        <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full w-fit">
          {msg.stepLabel}
        </span>
      )}
      <div
        className={`rounded-2xl px-4 py-2.5 text-sm whitespace-pre-line ${
          msg.from === "user"
            ? "bg-primary text-primary-foreground rounded-br-md"
            : "glass-card gold-border border rounded-bl-md text-foreground"
        }`}
      >
        {msg.text}
      </div>
    </div>
    {msg.from === "user" && (
      <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
        <User size={14} className="text-primary" />
      </div>
    )}
  </motion.div>
);

interface OptionButtonsProps {
  options: MenuOption[];
  onSelect: (option: MenuOption) => void;
}

export const OptionButtons = ({ options, onSelect }: OptionButtonsProps) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-wrap gap-2 pl-9"
  >
    {options.map((opt) => (
      <button
        key={opt.id}
        onClick={() => onSelect(opt)}
        className="text-xs px-3 py-2 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
      >
        {opt.emoji} {opt.label}
      </button>
    ))}
  </motion.div>
);
