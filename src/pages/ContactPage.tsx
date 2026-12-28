import React, { useState } from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';
import { Mail, MapPin, Building, Phone } from 'lucide-react';

const CONTACT_EMAIL = 'Indoochat@gmail.com';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    language: 'English'
  });
  const [submitted, setSubmitted] = useState(false);

  // No backend form: the visitor's own mail app sends the message, so the
  // page never claims a message arrived when it didn't.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = [
      formData.message,
      '',
      '---',
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Preferred language: ${formData.language}`,
    ].join('\n');
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(formData.subject)}` +
      `&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl">
        <ScrollReveal direction="up">
          <span className="inline-block px-4 py-1.5 rounded-full border border-green-200 text-brand-green bg-green-50 font-semibold text-sm mb-6">
            Get In Touch
          </span>
          <h1 className="font-heading font-extrabold text-[48px] md:text-[56px] text-text-primary leading-tight mb-8">
            We'd Love to <span className="text-gradient-brand">Hear From You</span>
          </h1>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <ScrollReveal direction="left" delay={0.1}>
              <p className="text-text-body text-lg leading-relaxed">
                Questions about the app, your account, translation or privacy? Write to us by email.
              </p>
            </ScrollReveal>

            <div className="space-y-6">
              {[
                { icon: <Building className="text-slate-600" />, label: 'Company', val: 'Jai Shree Ram International Private Limited' },
                { icon: <MapPin className="text-brand-red" />, label: 'Headquarters', val: 'Tower B, 3rd Floor, Unitech CyberPark, Sector 39, Gurugram, Haryana - 122003' },

                { icon: <Mail className="text-brand-blue" />, label: 'Email Support', val: CONTACT_EMAIL },
                { icon: <Phone className="text-brand-green" />, label: 'Call Us (Support)', val: '+91 9582210289' },
              ].map((item, i) => (
                <ScrollReveal key={i} direction="left" delay={0.2 + i * 0.05}>
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-text-primary text-sm uppercase tracking-wide">{item.label}</h4>
                      <p className="text-text-body text-sm mt-1">{item.val}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="right" delay={0.2}>
              <div className="bg-gray-50 border border-gray-100 rounded-3xl p-8 shadow-sm">
                {submitted ? (
                  <div className="text-center py-12">
                    <h3 className="font-heading font-bold text-2xl text-brand-green mb-3">Almost there</h3>
                    <p className="text-text-body">
                      Your email app should now be open with your message. Press send there to reach us.
                      If nothing opened, write to{' '}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-blue font-semibold underline">{CONTACT_EMAIL}</a>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-sm font-semibold text-text-primary underline"
                    >
                      Back to the form
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-text-primary uppercase mb-2">Your Name</label>
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={e => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-text-primary uppercase mb-2">Email Address</label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={e => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-text-primary uppercase mb-2">Subject</label>
                        <input 
                          type="text" 
                          required
                          value={formData.subject}
                          onChange={e => setFormData({...formData, subject: e.target.value})}
                          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-text-primary uppercase mb-2">Preferred Language</label>
                        <select 
                          value={formData.language}
                          onChange={e => setFormData({...formData, language: e.target.value})}
                          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue"
                        >
                          <option>English</option>
                          <option>Hindi (हिंदी)</option>
                          <option>Tamil (தமிழ்)</option>
                          <option>Telugu (తెలుగు)</option>
                          <option>Spanish (Español)</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-text-primary uppercase mb-2">Message</label>
                      <textarea 
                        rows={5}
                        required
                        value={formData.message}
                        onChange={e => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-blue resize-none"
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-brand-blue text-white font-bold py-4 px-6 rounded-xl hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                    >
                      Write email
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
