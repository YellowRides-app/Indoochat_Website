import React from 'react';

export type LayoutType = 'hero' | 'left' | 'right' | 'centered';
export type VisualType = 'single-phone' | 'double-phone' | 'laptop-phone' | 'grid' | 'none';

export interface FeatureSection {
  id: string;
  layout: LayoutType;
  backgroundColor: string;
  title: React.ReactNode;
  description: React.ReactNode;
  visualType: VisualType;
  buttonText?: string;
  buttonLink?: string;
  featuresList?: string[];
}

export interface FeatureDetail {
  slug: string;
  navTitle: string;
  title: string;
  sections: FeatureSection[];
  faqs: { question: string; answer: string }[];
}

export const featuresData: Record<string, FeatureDetail> = {
  "instant-translation": {
    slug: "instant-translation",
    navTitle: "Translation",
    title: "Instant Message Translation",
    sections: [
      {
        id: "hero",
        layout: "hero",
        backgroundColor: "#FFF9F2", // Light Beige
        title: <>Connection is <br /> a word away</>,
        description: "Translate any message instantly while chatting. With support for 400+ languages, including all 22 Indian languages, distance is no longer a barrier.",
        visualType: "single-phone",
        buttonText: "Download Now",
        buttonLink: "/#download"
      },
      {
        id: "section-2",
        layout: "left",
        backgroundColor: "#E8F8E8", // Light Green
        title: "Chat easily and seamlessly",
        description: "Indoochat's real-time translation engine allows you to communicate effortlessly with anyone, anywhere in the world. Messages are translated the moment they are sent or received.",
        visualType: "double-phone",
        buttonText: "Learn more",
        buttonLink: "#"
      },
      {
        id: "section-3",
        layout: "right",
        backgroundColor: "#FFFFFF", // White
        title: "Sync across devices",
        description: "Your translated chats are synced in real-time across your phone and laptop. Start a conversation on the go, and finish it at your desk.",
        visualType: "laptop-phone",
        featuresList: [
          "Zero latency translation",
          "Context-aware AI",
          "Offline mode available"
        ]
      }
    ],
    faqs: [
      { question: "How many languages are supported?", answer: "We support 400+ languages, including all 22 scheduled Indian languages." },
      { question: "Does translation work offline?", answer: "Yes! You can download language packs for offline translation." },
      { question: "Is my translated data secure?", answer: "Absolutely. All translations happen entirely on-device or via encrypted channels. We do not store your chat data." }
    ]
  },
  "voice-video-calls": {
    slug: "voice-video-calls",
    navTitle: "Calls",
    title: "HD Voice & Video Calls",
    sections: [
      {
        id: "hero",
        layout: "hero",
        backgroundColor: "#E8F8E8", // Light Green
        title: <>Crystal clear <br /> conversations</>,
        description: "Experience high-definition voice and video calling. Whether you're calling across the street or across the globe, Indoochat ensures your connection remains stable and clear.",
        visualType: "laptop-phone", // Changed to laptop-phone for variety
        buttonText: "Try Calls",
        buttonLink: "/#download"
      },
      {
        id: "section-2",
        layout: "right", // Changed from left to right
        backgroundColor: "#FFFFFF",
        title: "Calling for groups",
        description: "Seamlessly transition from a 1-on-1 chat to a group call with up to 32 participants. Perfect for family catch-ups or team meetings.",
        visualType: "single-phone", // Changed to single-phone
        featuresList: [
          "Up to 32 participants",
          "One-tap join links",
          "Low bandwidth mode"
        ]
      },
      {
        id: "section-3",
        layout: "left",
        backgroundColor: "#FFF9F2", // Beige
        title: "Call easily and privately",
        description: "All voice and video calls are protected by state-of-the-art end-to-end encryption. No one, not even Indoochat, can listen to your calls.",
        visualType: "double-phone",
      }
    ],
    faqs: [
      { question: "How many people can join a group call?", answer: "You can add up to 32 participants to a single group voice or video call." },
      { question: "Does it consume a lot of data?", answer: "No, Indoochat features a built-in low bandwidth mode specifically designed to save your mobile data." }
    ]
  },
  "rich-messaging": {
    slug: "rich-messaging",
    navTitle: "Messaging",
    title: "Rich Messaging Experience",
    sections: [
      {
        id: "hero",
        layout: "hero",
        backgroundColor: "#F0F4FF", // Light Blue for variety
        title: <>Express yourself <br /> freely</>,
        description: "Indoochat goes beyond simple text. Send high-resolution photos, 4K videos, voice notes, documents, and interactive stickers.",
        visualType: "double-phone", // Double phones up top
        buttonText: "Start Messaging",
        buttonLink: "/#download"
      },
      {
        id: "section-2",
        layout: "left",
        backgroundColor: "#FFFFFF",
        title: "Keep the conversation going",
        description: "Use Indoochat on your computer and seamlessly sync your media gallery, voice notes, and documents across all your devices.",
        visualType: "laptop-phone",
        featuresList: [
          "Smart Media Gallery",
          "Hands-free voice notes",
          "Instant cross-device sync"
        ]
      },
      {
        id: "section-3",
        layout: "right",
        backgroundColor: "#E8F8E8",
        title: "Share without limits",
        description: "Send files up to 2GB without compression limits. From large presentations to long 4K videos, share it all natively.",
        visualType: "single-phone"
      }
    ],
    faqs: [
      { question: "What is the maximum file size I can send?", answer: "You can send documents, videos, and files up to 2GB in size." },
      { question: "Are my photos compressed?", answer: "You have the option to send media in 'HD Quality' which preserves the original resolution." }
    ]
  },
  "live-location": {
    slug: "live-location",
    navTitle: "Location",
    title: "Live Location Sharing",
    sections: [
      {
        id: "hero",
        layout: "hero",
        backgroundColor: "#FFF9F2",
        title: <>Never get <br /> lost again</>,
        description: "Share your real-time location with trusted contacts or groups. You control exactly who sees your location and for how long.",
        visualType: "single-phone",
        buttonText: "Share Location",
        buttonLink: "/#download"
      },
      {
        id: "section-2",
        layout: "right",
        backgroundColor: "#FFFFFF",
        title: "Total control & Safety",
        description: "Share for 15 minutes, 1 hour, or 8 hours. Stop sharing instantly with one tap. Your location data is end-to-end encrypted.",
        visualType: "double-phone",
        featuresList: [
          "Granular time controls",
          "Battery optimized",
          "End-to-end encrypted"
        ]
      }
    ],
    faqs: [
      { question: "Does live location drain battery?", answer: "Our location engine runs efficiently in the background to minimize battery drain." },
      { question: "Who can see my location?", answer: "Only the people or groups you explicitly share your location with." }
    ]
  },
  "polls-reactions": {
    slug: "polls-reactions",
    navTitle: "Reactions",
    title: "Interactive Polls & Reactions",
    sections: [
      {
        id: "hero",
        layout: "hero",
        backgroundColor: "#E8F8E8",
        title: <>Decide faster, <br /> together</>,
        description: "Cut through the clutter by creating polls to quickly gather opinions, vote on meetup spots, or make collaborative decisions.",
        visualType: "double-phone",
        buttonText: "Create a Poll",
        buttonLink: "/#download"
      },
      {
        id: "section-2",
        layout: "left",
        backgroundColor: "#FFFFFF",
        title: "React instantly",
        description: "Don't want to type a reply? Simply long-press any message to react with thousands of emojis, keeping the conversation flowing smoothly.",
        visualType: "single-phone",
        featuresList: [
          "Multiple choice polls",
          "Anonymous voting",
          "Custom reaction emojis"
        ]
      }
    ],
    faqs: [
      { question: "Can I allow multiple votes on a poll?", answer: "Yes, you can toggle the 'Allow Multiple Answers' setting when creating a poll." },
      { question: "Can I customize the quick reactions?", answer: "Yes, you can pin your favorite emojis to the quick reaction bar in settings." }
    ]
  },
  "groups-channels": {
    slug: "groups-channels",
    navTitle: "Communities",
    title: "Groups & Channels",
    sections: [
      {
        id: "hero",
        layout: "hero",
        backgroundColor: "#F5F5F5", // Light Gray
        title: <>Communities of <br /> any size</>,
        description: "Whether you're organizing a family reunion for 20 people or running a broadcast channel for 2 million followers, Indoochat scales to your needs.",
        visualType: "laptop-phone",
        buttonText: "Build Communities",
        buttonLink: "/#download"
      },
      {
        id: "section-2",
        layout: "right",
        backgroundColor: "#FFF9F2",
        title: "Powerful Admin controls",
        description: "Groups support interactive collaboration with powerful moderation tools to manage members, restrict messaging, and assign roles.",
        visualType: "single-phone"
      },
      {
        id: "section-3",
        layout: "left",
        backgroundColor: "#FFFFFF",
        title: "One-way broadcasts",
        description: "Channels provide a clean, one-way broadcast medium for creators, businesses, and news outlets to reach massive audiences instantly.",
        visualType: "double-phone",
        featuresList: [
          "Unlimited channel subscribers",
          "Threaded replies in groups",
          "Advanced admin permissions"
        ]
      }
    ],
    faqs: [
      { question: "What's the difference between a Group and a Channel?", answer: "Groups allow all members to chat and interact. Channels are one-way broadcast tools where only admins can post." },
      { question: "Is there a limit to channel subscribers?", answer: "No, Channels can have an unlimited number of subscribers." }
    ]
  }
};
