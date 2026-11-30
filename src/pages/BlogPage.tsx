import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';

const BlogPage = () => {
  const posts = [
    {
      date: 'May 15, 2026',
      title: 'Under the Hood: How Indoochat Achieves <100ms Translation Latency',
      excerpt: 'Discover our pipeline combining quantized NLLB-200 models running on edge clusters and GPT-4 Hinglish processing routers.',
      author: 'Linguistics Tech Team'
    },
    {
      date: 'April 20, 2026',
      title: 'Why End-to-End Encryption is Vital for Indoochat',
      excerpt: 'Exploring our integration of the Signal Protocol and why we never cache encrypted keys on public servers.',
      author: 'Security Research Lab'
    },
    {
      date: 'March 10, 2026',
      title: 'Expanding Coverage: Support for 500+ International Dialects',
      excerpt: 'Details on our latest AI upgrades facilitating real-time chats between small dialects across Latin America and Asia.',
      author: 'Product Management'
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl">
        <ScrollReveal direction="up">
          <span className="inline-block px-4 py-1.5 rounded-full border border-red-200 text-brand-red bg-red-50 font-semibold text-sm mb-6">
            Latest News
          </span>
          <h1 className="font-heading font-extrabold text-[48px] text-text-primary leading-tight mb-8">
            Inside <span className="text-gradient-brand">Indoochat</span>
          </h1>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {posts.map((post, idx) => (
            <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
              <article className="border border-gray-100 rounded-3xl p-6 hover:shadow-md transition-all h-full flex flex-col">
                <span className="text-xs text-text-body font-semibold">{post.date}</span>
                <h3 className="font-heading font-bold text-xl text-text-primary mt-3 mb-2 leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-text-body leading-relaxed flex-grow">
                  {post.excerpt}
                </p>
                <div className="border-t border-gray-50 pt-4 mt-6 flex justify-between items-center text-xs">
                  <span className="font-bold text-text-primary">{post.author}</span>
                  <span className="text-brand-blue font-bold cursor-pointer">Read →</span>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
