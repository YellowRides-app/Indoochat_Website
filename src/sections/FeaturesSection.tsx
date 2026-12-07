import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import FeatureCard from '../components/ui/FeatureCard';
import ScrollReveal from '../components/ui/ScrollReveal';
import { Languages, Video, MessageCircle, MapPin, BarChart3, Users } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: <Languages size={20} />,
      iconBgColor: 'bg-brand-blue',
      title: "Instant Message Translation",
      description: "Translate any message instantly while chatting. Supports 400+ languages, including all 22 Indian languages.",
      tag: "Core Feature",
      slug: "instant-translation"
    },
    {
      icon: <Video size={20} />,
      iconBgColor: 'bg-brand-green',
      title: "HD Voice & Video Calls",
      description: <>Crystal-clear calls powered by WebRTC technology. Free calling to any <span className="notranslate">Indoochat</span> user worldwide.</>,
      tag: "Free Forever",
      slug: "voice-video-calls"
    },
    {
      icon: <MessageCircle size={20} />,
      iconBgColor: 'bg-brand-yellow',
      title: "Rich Messaging",
      description: "Send texts, emojis, GIFs, voice notes, documents, contacts, and locations — all end-to-end encrypted.",
      slug: "rich-messaging"
    },
    {
      icon: <MapPin size={20} />,
      iconBgColor: 'bg-brand-red',
      title: "Live Location Sharing",
      description: "Share your real-time location with trusted contacts for up to 8 hours. Perfect for meetups and safety.",
      slug: "live-location"
    },
    {
      icon: <BarChart3 size={20} />,
      iconBgColor: 'bg-brand-blue',
      title: "Polls & Reactions",
      description: "Create polls in any chat, react to messages with emojis, and forward content to up to 5 chats at once.",
      slug: "polls-reactions"
    },
    {
      icon: <Users size={20} />,
      iconBgColor: 'bg-brand-green',
      title: "Groups & Channels",
      description: "Create groups for friends and family, or follow Channels for one-way broadcasts from creators and businesses.",
      slug: "groups-channels"
    }
  ];

  return (
    <section id="features" className="pt-12 pb-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionHeading
          title={<span className="text-3xl md:text-4xl">Everything You Need to Connect</span>}
          subtitle={<><span className="notranslate">Indoochat</span> brings people closer with powerful features</>}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {features.map((feature, index) => (
            <ScrollReveal key={index} direction="up" delay={index * 0.1}>
              <FeatureCard {...feature} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
