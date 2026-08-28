import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Paperclip, Mic, Smile, CheckCheck, Circle, Phone, Video } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Message {
  id: string;
  sender: 'me' | 'mark' | 'bot';
  text: string;
  time: string;
  reactions?: string[];
  isVoice?: boolean;
}

export const ZenithChatApp: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'mark', text: 'Hey there! Welcome to ZenithChat built with React Native and Shopify FlashList 🚀', time: '10:04 AM', reactions: ['🔥', '⚡'] },
    { id: '2', sender: 'mark', text: 'Feel free to test out sending messages or ask me anything about my mobile experience!', time: '10:05 AM' },
    { id: '3', sender: 'me', text: 'Awesome UI! How do you achieve 60 FPS animations in your apps?', time: '10:06 AM' },
    { id: '4', sender: 'mark', text: 'We run high-frequency gestures and layout calculations directly on the UI thread using Reanimated 3 Worklets and JSI bindings, bypassing the JS bridge entirely.', time: '10:06 AM', reactions: ['💯'] },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsgText = inputVal.trim();
    const newMsg: Message = {
      id: Date.now().toString(),
      sender: 'me',
      text: userMsgText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputVal('');

    // Trigger Mark's reply simulation
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let reply = "Thanks for checking out my work! I'm currently open for React Native engineering roles and contract apps.";
      const lower = userMsgText.toLowerCase();
      if (lower.includes('expo') || lower.includes('eas')) {
        reply = "Expo SDK 52 with Expo Router v4 is my go-to stack. EAS Build and Submit save hundreds of hours in CI/CD.";
      } else if (lower.includes('hire') || lower.includes('email') || lower.includes('contact')) {
        reply = "You can reach me directly at m.terante.146537.tc@umindanao.edu.ph or through the Contact form below!";
      } else if (lower.includes('um') || lower.includes('mindanao') || lower.includes('school')) {
        reply = "I'm proud to represent University of Mindanao! Building top-tier tech talent in Mindanao.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'mark',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          reactions: ['🚀'],
        },
      ]);
      confetti({ particleCount: 20, spread: 45, origin: { y: 0.7 } });
    }, 1400);
  };

  const addReaction = (msgId: string, emoji: string) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === msgId) {
          const reactions = msg.reactions || [];
          return {
            ...msg,
            reactions: reactions.includes(emoji)
              ? reactions.filter((r) => r !== emoji)
              : [...reactions, emoji],
          };
        }
        return msg;
      })
    );
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 select-none text-xs">
      {/* Chat Header */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-bold text-xs shadow-md">
              MT
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-950" />
          </div>
          <div>
            <div className="font-bold text-slate-100 text-xs">Mark Terante</div>
            <div className="text-[10px] text-emerald-400 font-mono">
              {isTyping ? 'Typing in React Native...' : 'Online • University of Mindanao'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-slate-400">
          <button className="p-1 rounded-full hover:bg-slate-800"><Phone className="w-3.5 h-3.5" /></button>
          <button className="p-1 rounded-full hover:bg-slate-800"><Video className="w-3.5 h-3.5" /></button>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 no-scrollbar">
        {messages.map((msg) => {
          const isMe = msg.sender === 'me';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs relative group ${
                  isMe
                    ? 'bg-emerald-600 text-white rounded-br-none shadow-md shadow-emerald-950/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                }`}
              >
                <p className="leading-relaxed">{msg.text}</p>
                <div
                  className={`text-[9px] font-mono mt-1 flex items-center gap-1 ${
                    isMe ? 'text-emerald-200 justify-end' : 'text-slate-400 justify-start'
                  }`}
                >
                  <span>{msg.time}</span>
                  {isMe && <CheckCheck className="w-2.5 h-2.5 text-emerald-300" />}
                </div>

                {/* Reaction Quick Bar on Hover / Tap */}
                <div
                  className={`absolute -top-3 ${
                    isMe ? 'right-0' : 'left-0'
                  } hidden group-hover:flex items-center gap-1 bg-slate-800/95 border border-slate-700 rounded-full px-1.5 py-0.5 shadow-lg z-10`}
                >
                  {['👍', '🔥', '❤️', '💡'].map((em) => (
                    <button
                      key={em}
                      onClick={() => addReaction(msg.id, em)}
                      className="hover:scale-125 transition-all text-xs"
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reaction Badges */}
              {msg.reactions && msg.reactions.length > 0 && (
                <div className="flex gap-1 mt-1">
                  {msg.reactions.map((r, i) => (
                    <span
                      key={i}
                      className="px-1.5 py-0.2 rounded-full bg-slate-800 border border-slate-700 text-[10px]"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 w-16 p-2 rounded-2xl rounded-bl-none">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Suggested Quick Prompts */}
      <div className="px-3 py-1 flex gap-1.5 overflow-x-auto no-scrollbar bg-slate-950/80">
        {[
          '🚀 Tell me about your Expo experience',
          '💼 Are you available for hire?',
          '🎓 Tell me about University of Mindanao',
        ].map((prompt, i) => (
          <button
            key={i}
            onClick={() => {
              setInputVal(prompt);
            }}
            className="px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-[10px] text-slate-300 whitespace-nowrap hover:bg-slate-800 hover:text-white"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSend}
        className="p-2.5 border-t border-slate-800/80 bg-slate-900/90 flex items-center gap-1.5"
      >
        <button
          type="button"
          className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-200"
        >
          <Paperclip className="w-3.5 h-3.5" />
        </button>

        <input
          type="text"
          placeholder="Type message to Mark..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50"
        />

        <button
          type="submit"
          disabled={!inputVal.trim()}
          className="p-1.5 rounded-xl bg-emerald-500 disabled:opacity-40 text-slate-950 font-bold active:scale-95 transition-all shadow-md shadow-emerald-500/20"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
