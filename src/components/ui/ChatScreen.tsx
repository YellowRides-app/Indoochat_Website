import React from 'react';
import clsx from 'clsx';
import { ArrowLeft, Video, Phone, MoreVertical, Smile, Paperclip, Mic, CheckCheck } from 'lucide-react';

/**
 * The IndooChat chat screen used inside <PhoneFrame>: app bar, message list and input bar,
 * laid out in phone dp like the real app. Pair it with PhoneFrame statusBar="light"
 * statusBarClassName={CHAT_BAR} so the status bar matches the app bar.
 */
export const CHAT_BAR = 'bg-[#1A73E8]';
const CHAT_BG = {
  backgroundColor: '#E5DDD5',
  backgroundImage: 'radial-gradient(rgba(0,0,0,0.045) 1px, transparent 1px)',
  backgroundSize: '16px 16px',
};

interface ChatScreenProps {
  title: string;
  subtitle: string;
  avatar: string;
  avatarClassName?: string;
  children: React.ReactNode;
  /** Drawn over the chat, e.g. the attachment picker. */
  sheet?: React.ReactNode;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ title, subtitle, avatar, avatarClassName = 'bg-blue-400', children, sheet }) => (
  <>
    {/* App bar */}
    <div className={clsx('flex shrink-0 items-center gap-2.5 px-3 pb-3 pt-1 text-white', CHAT_BAR)}>
      <ArrowLeft size={22} className="shrink-0 opacity-90" />
      <div className={clsx('flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[16px] font-bold text-white', avatarClassName)}>
        {avatar}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[16px] font-bold leading-tight">{title}</p>
        <p className="truncate text-[12px] text-blue-100">{subtitle}</p>
      </div>
      <Video size={22} className="shrink-0" />
      <Phone size={19} className="ml-2 shrink-0" />
      <MoreVertical size={20} className="ml-1 shrink-0" />
    </div>

    {/* Messages */}
    <div className="relative flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden px-3 py-3" style={CHAT_BG}>
      <div className="mx-auto mb-1 rounded-lg bg-white/85 px-3 py-1 text-[12px] font-medium text-slate-500 shadow-sm">Today</div>
      {children}
    </div>

    {/* Input bar */}
    <div className="flex shrink-0 items-center gap-2 bg-[#F0F2F5] px-2 pb-7 pt-2">
      <div className="flex flex-1 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-3.5 py-2.5 text-slate-400 shadow-sm">
        <Smile size={20} />
        <span className="flex-1 text-[15px]">Message</span>
        <Paperclip size={19} />
      </div>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1A73E8] text-white shadow-md">
        <Mic size={20} />
      </div>
    </div>

    {sheet && (
      <>
        <div className="absolute inset-0 z-30 bg-black/25" />
        <div className="absolute inset-x-0 bottom-0 z-30">{sheet}</div>
      </>
    )}
  </>
);

export const Incoming: React.FC<{ children: React.ReactNode; sender?: string; senderClassName?: string; time?: string }> = ({
  children, sender, senderClassName = 'text-orange-500', time = '9:41',
}) => (
  <div className="max-w-[82%] self-start rounded-2xl rounded-tl-md bg-white px-3 pb-1.5 pt-2 shadow-sm">
    {sender && <p className={clsx('mb-0.5 text-[13px] font-bold', senderClassName)}>{sender}</p>}
    <p className="text-[15px] leading-snug text-slate-800">{children}</p>
    <p className="mt-0.5 text-right text-[11px] text-slate-400">{time}</p>
  </div>
);

export const Outgoing: React.FC<{ children: React.ReactNode; time?: string }> = ({ children, time = '9:42' }) => (
  <div className="max-w-[82%] self-end rounded-2xl rounded-tr-md bg-[#DCF8C6] px-3 pb-1.5 pt-2 shadow-sm">
    <p className="text-[15px] leading-snug text-slate-800">{children}</p>
    <p className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-slate-500">
      {time} <CheckCheck size={14} className="text-[#1A73E8]" />
    </p>
  </div>
);

/** The translation shown under a message in the reader's language. */
export const Translated: React.FC<{ children: React.ReactNode; from?: string }> = ({ children, from }) => (
  <div className="-mt-1 max-w-[82%] self-start rounded-xl rounded-tl-sm border border-blue-100 bg-blue-50 px-3 py-1.5 shadow-sm">
    <p className="text-[11px] font-bold uppercase tracking-wide text-[#1A73E8]">{from ? `Translated from ${from}` : 'Translated'}</p>
    <p className="text-[14px] font-medium leading-snug text-slate-800">{children}</p>
  </div>
);

export default ChatScreen;
