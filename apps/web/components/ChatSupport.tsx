"use client";

import { useState } from "react";
import { BsChatDots, BsX, BsSend } from "react-icons/bs";

export function ChatSupport() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'support', text: string}[]>([]);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user' as const, text: input }];
    setMessages(newMessages);
    setInput("");

    // Mock response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: 'support', text: "This is our chat support. Thanks for reaching out!" }
      ]);
    }, 500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl w-80 h-[400px] flex flex-col border border-gray-200 dark:border-zinc-800 overflow-hidden">
          <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <h3 className="font-semibold">Chat Support</h3>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">
              <BsX size={24} />
            </button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
            {messages.length === 0 ? (
              <div className="text-center text-sm text-gray-500 dark:text-gray-400 mt-10">
                How can we help you today?
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div key={idx} className={`max-w-[80%] rounded-lg p-3 text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white self-end' : 'bg-gray-100 dark:bg-zinc-800 text-gray-800 dark:text-gray-200 self-start'}`}>
                  {msg.text}
                </div>
              ))
            )}
          </div>
          
          <form onSubmit={handleSend} className="p-3 border-t border-gray-200 dark:border-zinc-800 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..." 
              className="flex-1 bg-gray-100 dark:bg-zinc-800 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 dark:text-white"
            />
            <button type="submit" className="bg-blue-600 text-white rounded-full p-2 hover:bg-blue-700 transition-colors">
              <BsSend size={18} className="ml-0.5" />
            </button>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-105"
        >
          <BsChatDots size={28} />
        </button>
      )}
    </div>
  );
}
