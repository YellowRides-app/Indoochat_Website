import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Video, MapPin, BarChart2, Image as ImageIcon, Music, Volume2, ArrowLeft } from 'lucide-react';
import PhoneFrame from './PhoneFrame';
import ChatScreen, { CHAT_BAR, Incoming, Outgoing, Translated } from './ChatScreen';

interface FeatureMockupProps {
  slug: string;
}

const PhoneOffIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"></path><line x1="23" y1="1" x2="1" y2="23"></line></svg>
);

// Every screen is laid out in phone dp (see PhoneFrame), like the real IndooChat app.
const FeatureMockup: React.FC<FeatureMockupProps> = ({ slug }) => {
  switch (slug) {
    case 'instant-translation':
      return (
        <PhoneFrame statusBar="light" statusBarClassName={CHAT_BAR}>
          <ChatScreen title="Sofía García" subtitle="online · speaks Spanish" avatar="S" avatarClassName="bg-rose-400">
            <Incoming time="9:38">¡Hola! ¿Cómo estás?</Incoming>
            <Translated from="Spanish">Hello! How are you?</Translated>
            <Outgoing time="9:39">I'm doing great, thanks!</Outgoing>
            <Incoming time="9:40">¿Quieres tomar un café mañana?</Incoming>
            <Translated from="Spanish">Do you want to grab a coffee tomorrow?</Translated>
            <Outgoing time="9:41">Sure! 10 AM at the usual place ☕</Outgoing>
          </ChatScreen>
        </PhoneFrame>
      );

    case 'voice-video-calls':
      return (
        <PhoneFrame statusBar="light" screenClassName="bg-gradient-to-b from-[#1e2a5a] via-[#25204d] to-[#0f172a]" time="10:24">
          <div className="flex flex-1 flex-col items-center justify-between px-6 pb-12 pt-6 text-white">
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-medium">
              <span className="h-2 w-2 rounded-full bg-green-400" /> End-to-end encrypted
            </div>
            <div className="flex flex-col items-center">
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ repeat: Infinity, duration: 2.4 }}
                className="mb-6 flex h-36 w-36 items-center justify-center rounded-full border-4 border-white/15 bg-gradient-to-tr from-blue-400 to-indigo-500 text-5xl font-bold"
              >
                A
              </motion.div>
              <h3 className="text-[26px] font-bold">Aarav Patel</h3>
              <p className="mt-1 text-[15px] text-white/70">04:23 · HD voice</p>
            </div>
            <div className="flex w-full justify-around rounded-[28px] bg-black/30 px-4 py-4 backdrop-blur-md">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15"><Mic size={24} /></div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15"><Video size={24} /></div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15"><Volume2 size={24} /></div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-500 shadow-lg shadow-red-500/40"><PhoneOffIcon /></div>
            </div>
          </div>
        </PhoneFrame>
      );

    case 'rich-messaging':
      return (
        <PhoneFrame statusBar="light" statusBarClassName={CHAT_BAR}>
          <ChatScreen title="Neha Kapoor" subtitle="online" avatar="N" avatarClassName="bg-violet-400">
            <div className="max-w-[78%] self-start rounded-2xl rounded-tl-md bg-white p-1.5 shadow-sm">
              <div className="flex h-36 w-full items-center justify-center rounded-xl bg-gradient-to-br from-sky-200 via-emerald-100 to-amber-100 text-slate-500">
                <ImageIcon size={32} />
              </div>
              <p className="px-1.5 pt-1.5 text-[15px] text-slate-800">Check out this photo!</p>
              <p className="px-1.5 text-right text-[11px] text-slate-400">10:12</p>
            </div>
            <div className="flex w-[78%] items-center gap-3 self-end rounded-2xl rounded-tr-md bg-[#DCF8C6] px-3 py-2.5 shadow-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1A73E8] text-white"><Music size={16} /></div>
              <div className="flex flex-1 items-center gap-[3px]">
                {[2, 4, 3, 6, 4, 7, 5, 3, 6, 4, 2, 5, 3, 2].map((h, i) => (
                  <motion.div key={i} animate={{ height: [6, h * 3.5, 6] }} transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.08 }} className="w-[3px] rounded-full bg-slate-500" />
                ))}
              </div>
              <span className="text-[12px] text-slate-500">0:12</span>
            </div>
            <div className="flex max-w-[78%] items-center gap-3 self-start rounded-2xl rounded-tl-md bg-white px-3 py-2.5 shadow-sm">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[12px] font-bold text-red-500">PDF</div>
              <div className="min-w-0">
                <p className="truncate text-[15px] font-medium text-slate-800">Trip-itinerary.pdf</p>
                <p className="text-[12px] text-slate-400">2 pages · 1.4 MB</p>
              </div>
            </div>
          </ChatScreen>
        </PhoneFrame>
      );

    case 'live-location':
      return (
        <PhoneFrame statusBar="dark" screenClassName="bg-[#E5E9DF]">
          <div className="relative flex-1 overflow-hidden">
            {/* Map */}
            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#d5dbcd 2px, transparent 2px), linear-gradient(90deg, #d5dbcd 2px, transparent 2px)', backgroundSize: '64px 64px' }} />
            <div className="absolute left-[-10%] top-[38%] h-5 w-[130%] -rotate-12 bg-white/90" />
            <div className="absolute left-[55%] top-[-10%] h-[130%] w-5 rotate-6 bg-white/90" />
            <div className="absolute left-[12%] top-[14%] h-24 w-28 rounded-2xl bg-[#cfe3c4]" />
            <div className="absolute bottom-[30%] right-[8%] h-20 w-24 rounded-2xl bg-[#bcd7ee]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div animate={{ scale: [1, 2.6], opacity: [0.45, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute h-16 w-16 rounded-full bg-blue-500" />
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white p-1 shadow-lg">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#1A73E8] text-white"><MapPin size={22} /></div>
              </div>
            </div>
            <div className="absolute left-3 right-3 top-2 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-md">
              <ArrowLeft size={22} className="text-slate-700" />
              <span className="text-[17px] font-bold text-slate-900">Live location</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 rounded-t-[28px] bg-white px-5 pb-10 pt-5 shadow-[0_-10px_30px_rgba(0,0,0,0.12)]">
              <p className="text-[17px] font-bold text-slate-900">Sharing live location</p>
              <p className="mb-4 text-[14px] text-slate-500">With Family · updated just now</p>
              <div className="rounded-xl bg-red-50 py-3 text-center text-[15px] font-bold text-red-600">Stop sharing</div>
            </div>
          </div>
        </PhoneFrame>
      );

    case 'polls-reactions':
      return (
        <PhoneFrame statusBar="light" statusBarClassName={CHAT_BAR}>
          <ChatScreen title="Weekend Plans" subtitle="Aisha, Rahul, Meera, You" avatar="WP" avatarClassName="bg-orange-400 text-[14px]">
            <div className="w-[86%] self-start rounded-2xl rounded-tl-md bg-white p-3 shadow-sm">
              <p className="mb-0.5 text-[13px] font-bold text-orange-500">Aisha</p>
              <div className="mb-3 flex items-center gap-2">
                <BarChart2 size={18} className="text-[#1A73E8]" />
                <span className="text-[16px] font-bold text-slate-900">Where should we meet?</span>
              </div>
              {[['Central Park Cafe', 65], ['Downtown Diner', 20], ['Pizza Place', 15]].map(([label, pct]) => (
                <div key={label} className="relative mb-2 flex h-10 items-center overflow-hidden rounded-lg bg-slate-50 px-3 text-[14px] font-medium text-slate-700">
                  <div className="absolute inset-y-0 left-0 bg-blue-100" style={{ width: `${pct}%` }} />
                  <span className="relative flex-1">{label}</span>
                  <span className="relative">{pct}%</span>
                </div>
              ))}
              <p className="mt-1 text-center text-[12px] text-slate-400">12 votes · 9:30</p>
            </div>
            <div className="flex gap-1 self-start rounded-full border border-slate-100 bg-white px-3 py-1.5 text-[18px] shadow-md">
              <span>👍</span><span>❤️</span><span>😂</span><span>🎉</span>
            </div>
            <Outgoing time="9:32">Central Park it is! 🙌</Outgoing>
          </ChatScreen>
        </PhoneFrame>
      );

    case 'groups-channels':
      return (
        <PhoneFrame statusBar="light" statusBarClassName={CHAT_BAR}>
          <ChatScreen title="Family & Friends" subtitle="24 members, 5 online" avatar={'👪'} avatarClassName="bg-emerald-500">
            <div className="self-center rounded-full bg-blue-50 px-3 py-1 text-[12px] font-bold text-[#1A73E8]">Rahul joined the group</div>
            <Incoming sender="Aisha" time="8:15">Hey everyone! Are we still meeting this weekend?</Incoming>
            <Incoming sender="Rahul · Bengali" senderClassName="text-purple-500" time="8:16">হ্যাঁ! আমি আসছি।</Incoming>
            <Translated>Yes! I'm coming.</Translated>
            <Outgoing time="8:17">Yes! Let's decide the place with a poll.</Outgoing>
          </ChatScreen>
        </PhoneFrame>
      );

    default:
      return (
        <PhoneFrame statusBar="light" statusBarClassName={CHAT_BAR}>
          <ChatScreen title="IndooChat" subtitle="online" avatar="I">
            <Incoming>Welcome to IndooChat 👋</Incoming>
          </ChatScreen>
        </PhoneFrame>
      );
  }
};

export default FeatureMockup;
