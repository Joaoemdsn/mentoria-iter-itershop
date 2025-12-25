import React, { useState, useRef, useEffect } from 'react';
import { X, Send, User, Loader2 } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { Message } from '../types';

const PITER_BOT_AVATAR = "https://i.im.ge/2025/12/25/BjVVrY.Brown-and-Light-Brown-Circle-Framed-Instagram-Profile-Picture-removebg-preview.png";

export const ChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Olá! Sou o Piter. Tem dúvidas sobre XP, Ranks ou Pitercoins? Pode perguntar!' }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setLoading(true);

    // Update UI immediately
    const newMessages: Message[] = [...messages, { role: 'user', text: userMsg }];
    setMessages(newMessages);

    // Call API
    // Format history for the service
    const historyForService = newMessages.slice(0, -1).map(m => ({
        role: m.role,
        parts: [{ text: m.text }] as [{text: string}]
    }));

    const responseText = await sendMessageToGemini(userMsg, historyForService);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#4f3228] text-[#eedcc6] px-5 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
        >
          <div className="relative w-8 h-8">
            <img src={PITER_BOT_AVATAR} alt="Piter" className="w-full h-full object-contain" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse border-2 border-[#4f3228]"></span>
          </div>
          <span className="font-semibold hidden sm:inline">Dúvidas?</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-full max-w-[350px] sm:w-96 bg-white rounded-2xl shadow-2xl border border-[#eedcc6] flex flex-col overflow-hidden max-h-[600px] h-[80vh] sm:h-[500px]">
          {/* Header */}
          <div className="bg-[#4f3228] p-4 flex justify-between items-center text-[#eedcc6]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#eedcc6] rounded-full p-0.5 overflow-hidden">
                <img src={PITER_BOT_AVATAR} alt="Piter" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-bold text-sm">Piter</h3>
                <p className="text-xs text-[#eedcc6]/70">Seu mascote preferido</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fcfaf7]">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-[#eedcc6]' : 'bg-transparent'}`}>
                    {msg.role === 'user' ? (
                        <User className="w-5 h-5 text-[#4f3228]" />
                    ) : (
                        <img src={PITER_BOT_AVATAR} alt="Piter" className="w-full h-full object-contain" />
                    )}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                    msg.role === 'user'
                      ? 'bg-[#eedcc6] text-[#4f3228] rounded-br-none'
                      : 'bg-white border border-[#eedcc6]/50 text-[#4f3228] rounded-bl-none shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                 <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-transparent">
                    <img src={PITER_BOT_AVATAR} alt="Piter" className="w-full h-full object-contain" />
                 </div>
                 <div className="bg-white border border-[#eedcc6]/50 rounded-2xl rounded-bl-none p-3 shadow-sm">
                    <Loader2 className="w-4 h-4 animate-spin text-[#4f3228]" />
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#eedcc6]/30 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua dúvida..."
              className="flex-1 bg-[#eedcc6]/10 text-[#4f3228] rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4f3228] placeholder-[#4f3228]/40"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-[#4f3228] text-[#eedcc6] p-2 rounded-xl hover:bg-[#3e2720] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};