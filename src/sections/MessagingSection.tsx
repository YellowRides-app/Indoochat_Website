import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';
import { FileText, Camera, Image, Music, MapPin, User } from 'lucide-react';
import PhoneFrame from '../components/ui/PhoneFrame';
import ChatScreen, { CHAT_BAR, Incoming, Outgoing, Translated } from '../components/ui/ChatScreen';

const MessagingSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl space-y-32">

        {/* ROW 1 */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 lg:pr-12">
            <ScrollReveal direction="left">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-black mb-6">
                Understand Every Message Instantly
              </h2>
              <p className="text-lg text-text-body leading-relaxed mb-6">
                Tap any message to see its translation. Original language detected automatically. Works offline for major Indian languages.
              </p>
              <div className="w-12 h-1 bg-brand-blue rounded-full"></div>
            </ScrollReveal>
          </div>
          <div className="flex-1 flex justify-center perspective-1000">
            <ScrollReveal direction="right">
              <PhoneFrame statusBar="light" statusBarClassName={CHAT_BAR}>
                <ChatScreen title="Priya Sharma" subtitle="online" avatar="P" avatarClassName="bg-pink-400">
                  <Outgoing time="9:40">Hi Priya! Are we still on for Sunday?</Outgoing>
                  <Incoming time="9:41">नमस्ते! हाँ, बिल्कुल। क्या हाल है?</Incoming>
                  <Translated from="Hindi">Hello! Yes, of course. How are you?</Translated>
                  <Outgoing time="9:42">Doing great, see you there 👋</Outgoing>
                </ChatScreen>
              </PhoneFrame>
            </ScrollReveal>
          </div>
        </div>

        {/* ROW 2 */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          <div className="flex-1 flex justify-center perspective-1000">
            <ScrollReveal direction="left">
              <PhoneFrame statusBar="light" statusBarClassName={CHAT_BAR}>
                <ChatScreen
                  title="Rahul Verma"
                  subtitle="online"
                  avatar="R"
                  avatarClassName="bg-emerald-500"
                  sheet={
                    <div className="rounded-t-[28px] bg-white px-6 pb-9 pt-3 shadow-[0_-10px_40px_rgba(0,0,0,0.12)]">
                      <div className="mx-auto mb-6 h-1.5 w-10 rounded-full bg-gray-300" />
                      <div className="grid grid-cols-3 gap-x-4 gap-y-6">
                        {[
                          { color: 'bg-[#7052FF]', name: 'Document', icon: <FileText size={22} /> },
                          { color: 'bg-[#FF3B70]', name: 'Camera', icon: <Camera size={22} /> },
                          { color: 'bg-[#A864FF]', name: 'Gallery', icon: <Image size={22} /> },
                          { color: 'bg-[#FF7A00]', name: 'Audio', icon: <Music size={22} /> },
                          { color: 'bg-[#00D154]', name: 'Location', icon: <MapPin size={22} /> },
                          { color: 'bg-[#0084FF]', name: 'Contact', icon: <User size={22} /> },
                        ].map((item) => (
                          <div key={item.name} className="flex flex-col items-center">
                            <div className={`mb-2 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-md ${item.color}`}>
                              {item.icon}
                            </div>
                            <span className="text-[13px] font-medium text-gray-600">{item.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  }
                >
                  <Incoming time="9:58">Goa trip was amazing 🏖️</Incoming>
                    <Outgoing time="9:59">Best trip ever!</Outgoing>
                    <Incoming time="10:01">Share the beach video too</Incoming>
                    <Outgoing time="10:01">Uploading in HD now</Outgoing>
                    <Incoming time="10:02">Can you send the trip photos?</Incoming>
                  <Outgoing time="10:03">Sure, one sec</Outgoing>
                </ChatScreen>
              </PhoneFrame>
            </ScrollReveal>
          </div>
          <div className="flex-1 lg:pl-12">
            <ScrollReveal direction="right">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-black mb-6">
                Share More Than Words
              </h2>
              <p className="text-lg text-text-body leading-relaxed mb-6">
                Photos, videos, voice notes, documents up to 2GB, contact cards, live locations, and interactive polls — all secured with end-to-end encryption.
              </p>
              <div className="w-12 h-1 bg-brand-green rounded-full"></div>
            </ScrollReveal>
          </div>
        </div>

        {/* ROW 3 */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 lg:pr-12">
            <ScrollReveal direction="left">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-black mb-6">
                Groups That Break Language Barriers
              </h2>
              <p className="text-lg text-text-body leading-relaxed mb-6">
                In <span className="notranslate">Indoochat</span> groups, each member reads messages in their own preferred language. A Hindi speaker and Tamil speaker can finally chat freely in the same group.
              </p>
              <div className="w-12 h-1 bg-brand-yellow rounded-full"></div>
            </ScrollReveal>
          </div>
          <div className="flex-1 flex justify-center perspective-1000">
            <ScrollReveal direction="right">
              <PhoneFrame statusBar="light" statusBarClassName={CHAT_BAR}>
                <ChatScreen title="Launch Team" subtitle="Amit, Karthik, You" avatar="LT" avatarClassName="bg-amber-500 text-[14px]">
                  <Incoming sender="Amit · Hindi" time="11:20">मुझे लगता है कि हमें अगले सप्ताह लॉन्च करना चाहिए।</Incoming>
                  <Translated>I think we should launch next week.</Translated>
                  <Incoming sender="Karthik · Tamil" senderClassName="text-purple-500" time="11:21">ஆம், மார்க்கெட்டிங் பொருட்கள் தயாராக உள்ளன.</Incoming>
                  <Translated>Yes, the marketing materials are ready.</Translated>
                  <Outgoing time="11:22">Great! Let's meet tomorrow.</Outgoing>
                </ChatScreen>
              </PhoneFrame>
            </ScrollReveal>
          </div>
        </div>

      </div>
    </section>
  );
};

export default MessagingSection;
