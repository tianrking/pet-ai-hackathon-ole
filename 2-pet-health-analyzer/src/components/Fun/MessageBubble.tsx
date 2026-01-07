"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: string;
  speaker: "pet" | "poop" | "system";
  delay?: number;
}

export function MessageBubble({ message, speaker, delay = 0 }: MessageBubbleProps) {
  const getStyles = () => {
    switch (speaker) {
      case "pet":
        return {
          bgColor: "bg-gradient-to-br from-blue-500 to-blue-600",
          textColor: "text-white",
          align: "justify-start",
          icon: "🐾",
        };
      case "poop":
        return {
          bgColor: "bg-gradient-to-br from-amber-500 to-amber-600",
          textColor: "text-white",
          align: "justify-center",
          icon: "💩",
        };
      case "system":
        return {
          bgColor: "bg-gray-100",
          textColor: "text-gray-800",
          align: "justify-start",
          icon: "ℹ️",
        };
      default:
        return {
          bgColor: "bg-gray-100",
          textColor: "text-gray-800",
          align: "justify-start",
          icon: "💬",
        };
    }
  };

  const styles = getStyles();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        transition={{ delay, duration: 0.4 }}
        className={cn("flex w-full mb-3", styles.align)}
      >
        <div
          className={cn(
            "flex items-start gap-3 max-w-[80%]",
            speaker === "poop" && "mx-auto"
          )}
        >
          {/* Icon */}
          {speaker !== "poop" && (
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-lg">
              {styles.icon}
            </div>
          )}

          {/* Bubble */}
          <div
            className={cn(
              "relative px-4 py-3 rounded-2xl shadow-md",
              styles.bgColor,
              speaker === "system" && "border border-gray-200"
            )}
          >
            {speaker === "poop" && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="text-3xl filter drop-shadow-lg">{styles.icon}</span>
              </div>
            )}

            <p className={cn("text-sm leading-relaxed", styles.textColor)}>
              {message}
            </p>

            {/* Tail */}
            {speaker !== "poop" && (
              <div
                className={cn(
                  "absolute top-4 w-0 h-0 border-t-8 border-b-8 border-r-8 border-transparent",
                  speaker === "pet" && "-left-2 border-r-pet",
                  speaker === "system" && "-left-2 border-r-gray-100"
                )}
              />
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

interface MessageConversationProps {
  messages: Array<{
    id: string;
    content: string;
    speaker: "pet" | "poop" | "system";
    delay?: number;
  }>;
}

export function MessageConversation({ messages }: MessageConversationProps) {
  return (
    <div className="space-y-2 py-4">
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message.content}
          speaker={message.speaker}
          delay={message.delay}
        />
      ))}
    </div>
  );
}
