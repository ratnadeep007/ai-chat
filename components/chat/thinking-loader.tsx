"use client";

import { useState, useEffect } from "react";
import { Brain, Zap, Coffee, Lightbulb, LucideIcon } from "lucide-react";

const THINKING_MESSAGES = [
  "🤖 Calculating the meaning of life... still 42",
  "⚡ Charging up my neural networks...",
  "🧠 Having deep thoughts about shallow learning...",
  "💭 Consulting the wisdom of the internet...",
  "🔮 Gazing into the crystal ball of data...",
  "☕ Taking a coffee break in the cloud...",
  "🎯 Aiming for the bullseye of intelligence...",
  "🚀 Launching thoughts into the stratosphere...",
  "🎪 Juggling mathematical concepts...",
  "🔬 Mixing up some digital chemistry...",
  "🎨 Painting with pixels of wisdom...",
  "🎭 Putting on my thinking cap (it's RGB)...",
  "🎲 Rolling the dice of randomness...",
  "🌟 Downloading inspiration from the cosmos...",
  "🎵 Composing a symphony of silicon thoughts...",
  "🏃 Running marathons in milliseconds...",
  "🎯 Connecting the dots... all of them...",
  "🔍 Searching for the perfect response...",
  "🧩 Assembling the puzzle pieces of knowledge...",
  "🎪 Performing computational acrobatics...",
];

const ICONS: LucideIcon[] = [Brain, Zap, Coffee, Lightbulb];

export function ThinkingLoader() {
  const [currentMessage, setCurrentMessage] = useState(THINKING_MESSAGES[0]);
  const [IconComponent, setIconComponent] = useState<LucideIcon>(Brain);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * THINKING_MESSAGES.length);
      const randomIconIndex = Math.floor(Math.random() * ICONS.length);
      setCurrentMessage(THINKING_MESSAGES[randomIndex]);
      setIconComponent(ICONS[randomIconIndex]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-start space-x-3 p-4 bg-muted/50 rounded-lg border border-border/50">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
        <IconComponent className="w-4 h-4 text-primary animate-pulse" />
      </div>
      <div className="flex-1 space-y-2">
        <div className="flex items-center space-x-2">
          <div className="text-sm font-medium text-foreground">AI Assistant</div>
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        </div>
        <div className="text-sm text-muted-foreground italic transition-all duration-500 ease-in-out">
          {currentMessage}
        </div>
      </div>
    </div>
  );
}