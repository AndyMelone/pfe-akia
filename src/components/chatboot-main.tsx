"use client";
import { AIInputWithLoading } from "@/components/ui/ai-input-with-loading";
import { SheetDescription } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

export default function ChatbootMain() {
  const [messages, setMessages] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const simulateResponse = async (message: string) => {
    const r = await fetch(
      "http://localhost:8000/question_answering" +
        "?query=" +
        encodeURIComponent(message) +
        "&model=gpt-4o-mini" +
        "&temperature=0.4",
      {
        method: "POST",
        headers: {
          accept: "application/json",
        },
      }
    );

    const data = await r.json();

    console.log(data);
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setMessages((prev) => [...prev, `You: ${message}`, `AI: ${data}`]);
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full">
      <SheetDescription className="flex flex-col flex-1 p-4" asChild>
        <section className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 pt-2">
            {/* {messages.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Commencez à discuter avec l'IA !
              </p>
            ) : (
              messages.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "p-3 rounded-lg max-w-[80%]",
                    msg.startsWith("You:")
                      ? "bg-blue-500 text-white ml-auto"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 mr-auto"
                  )}
                >
                  {msg}
                </div>
              ))
            )} */}

            {messages.map((msg, i) => {
              const isUser = msg.startsWith("You:");
              const cleanMsg = isUser
                ? msg.replace("You: ", "")
                : msg.replace("AI: ", "");

              return (
                <div
                  key={i}
                  className={cn(
                    "p-3 rounded-lg max-w-[80%] whitespace-pre-wrap",
                    isUser
                      ? "bg-blue-500 text-white ml-auto"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 mr-auto"
                  )}
                >
                  {isUser ? (
                    cleanMsg
                  ) : (
                    <ReactMarkdown>{cleanMsg}</ReactMarkdown>
                  )}
                </div>
              );
            })}

            <div ref={messagesEndRef} />
          </div>
          <div className="mb-10">
            <AIInputWithLoading
              onSubmit={simulateResponse}
              loadingDuration={3000}
              placeholder="Posez une question à l'IA..."
            />
          </div>
        </section>
      </SheetDescription>
    </div>
  );
}
