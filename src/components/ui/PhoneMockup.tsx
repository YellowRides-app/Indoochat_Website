import React from 'react';
import { Mic, Smile, Send } from 'lucide-react';

interface PhoneMockupProps {
  children?: React.ReactNode;
  className?: string;
}

const PhoneMockup: React.FC<PhoneMockupProps> = ({ children, className = '' }) => {
  return (
    <div className={`relative w-[280px] h-[560px] bg-dark-bg rounded-[44px] border-[8px] border-[#1a1a2a] shadow-2xl overflow-hidden shrink-0 ${className}`}>
      {/* Notch */}
      <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
        <div className="w-32 h-6 bg-[#1a1a2a] rounded-b-2xl flex items-center justify-center">
          <div className="w-16 h-1.5 bg-gray-800 rounded-full"></div>
          <div className="w-2 h-2 ml-2 bg-blue-900 rounded-full border border-blue-400 opacity-50"></div>
        </div>
      </div>

      {/* Screen Content */}
      <div className="absolute inset-0 bg-white pt-8 pb-1 flex flex-col h-full w-full">
        {children || <DefaultChatInterface />}
      </div>
    </div>
  );
};

const DefaultChatInterface = () => {
  return (
    <>
      {/* Header */}
      <div className="bg-[#075E54] text-white px-4 py-3 flex items-center shadow-md z-10 shrink-0">
        <div className="w-8 h-8 rounded-full bg-gray-300 overflow-hidden mr-3">
          <img loading="lazy" decoding="async" src="https://ui-avatars.com/api/?name=Rajesh+K&background=random" alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <div>
          <div className="font-semibold text-[15px]">Rajesh (Mumbai)</div>
          <div className="text-xs text-green-100">online</div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-[#E5DDD5] p-3 overflow-y-auto flex flex-col gap-3 scrollbar-hide" style={{ backgroundImage: 'url("https://transparenttextures.com/patterns/cubes.png")' }}>
        
        {/* Sent message */}
        <div className="self-end max-w-[85%] bg-[#DCF8C6] rounded-lg rounded-tr-none p-2 shadow-sm relative">
          <p className="text-[14px] text-gray-800 pr-12">Hey! Did you check the new designs?</p>
          <span className="text-[10px] text-gray-500 absolute bottom-1 right-2">10:42 ✓✓</span>
        </div>

        {/* Received message with translation */}
        <div className="self-start max-w-[85%] flex flex-col gap-1">
          <div className="bg-white rounded-lg rounded-tl-none p-2 shadow-sm relative">
            <p className="text-[14px] text-gray-800 pr-12">हाँ, मैंने देखे। बहुत अच्छे लग रहे हैं!</p>
            <span className="text-[10px] text-gray-500 absolute bottom-1 right-2">10:45</span>
          </div>
          {/* Translation Pill */}
          <div className="bg-blue-50 border border-blue-100 rounded-md p-1.5 px-2 text-[12px] text-brand-blue shadow-sm inline-block self-start">
            <span className="font-medium text-[10px] uppercase block mb-0.5 text-blue-500">Translated from Hindi ✓</span>
            Yes, I saw them. They look very good!
          </div>
        </div>

        {/* Sent message */}
        <div className="self-end max-w-[85%] bg-[#DCF8C6] rounded-lg rounded-tr-none p-2 shadow-sm relative mt-2">
          <p className="text-[14px] text-gray-800 pr-12">Awesome. Let's deploy today.</p>
          <span className="text-[10px] text-gray-500 absolute bottom-1 right-2">10:46 ✓✓</span>
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-[#f0f0f0] p-2 flex items-center gap-2 shrink-0">
        <div className="flex-1 bg-white rounded-full flex items-center px-3 py-2 shadow-sm">
          <Smile className="w-5 h-5 text-gray-400 mr-2" />
          <input type="text" placeholder="Message" className="flex-1 bg-transparent outline-none text-[15px]" disabled />
        </div>
        <div className="w-10 h-10 rounded-full bg-[#00897B] text-white flex items-center justify-center shadow-sm shrink-0">
          <Mic className="w-5 h-5" />
        </div>
      </div>
    </>
  );
};

export default PhoneMockup;
