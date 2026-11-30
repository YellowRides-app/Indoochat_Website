import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';

const CareersPage = () => {
  const jobs = [
    { title: 'NLP Research Engineer', dept: 'AI & Translation', loc: 'Remote / Bangalore', link: '#' },
    { title: 'Senior Android Engineer (Kotlin)', dept: 'Engineering', loc: 'Bangalore, India', link: '#' },
    { title: 'Security & Cryptography Auditor', dept: 'Security & Systems', loc: 'Remote', link: '#' },
    { title: 'Senior Product Designer', dept: 'Design', loc: 'Bangalore / Hybrid', link: '#' }
  ];

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <ScrollReveal direction="up">
          <span className="inline-block px-4 py-1.5 rounded-full border border-yellow-200 text-brand-yellow bg-yellow-50 font-semibold text-sm mb-6">
            Join Our Team
          </span>
          <h1 className="font-heading font-extrabold text-[48px] text-text-primary leading-tight mb-8">
            Build the Future of <br />
            <span className="text-gradient-brand">Global Chat</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <p className="text-lg text-text-body leading-relaxed mb-12">
            At Indoochat, we are solving the hard problems of language translation latency, real-time message compression,
            and zero-knowledge security profiles. If you are passionate about building products that touch millions of regional and international lives, we want to hear from you.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <h3 className="font-heading font-bold text-2xl text-text-primary mb-6">Open Positions</h3>
          <div className="space-y-4">
            {jobs.map((job, idx) => (
              <div
                key={idx}
                className="p-6 border border-gray-100 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-brand-blue/30 hover:shadow-sm transition-all"
              >
                <div>
                  <h4 className="font-heading font-bold text-lg text-text-primary">{job.title}</h4>
                  <div className="flex gap-3 text-xs text-text-body mt-1">
                    <span>{job.dept}</span>
                    <span>•</span>
                    <span>{job.loc}</span>
                  </div>
                </div>
                <a
                  href={job.link}
                  className="bg-blue-50 text-brand-blue font-bold px-5 py-2.5 rounded-xl hover:bg-brand-blue hover:text-white transition-all text-sm"
                >
                  Apply Now
                </a>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default CareersPage;
