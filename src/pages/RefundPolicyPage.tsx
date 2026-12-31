import { Link } from 'react-router-dom';
import { ArrowLeft, Ban, Banknote, CalendarCheck, Clock, Mail, RotateCcw } from 'lucide-react';
import ScrollReveal from '../components/ui/ScrollReveal';

const EMAIL = 'Indoochat@gmail.com';

const sections = [
  {
    icon: CalendarCheck,
    title: '1. Full Refund Within 7 Days',
    body: [
      'You can ask for a refund within 7 days of paying for the Translation Plan. You get the full amount back, and you do not have to give a reason.',
      'When the refund is made, the plan ends. Chats and calls keep working, because they are free.',
    ],
  },
  {
    icon: Mail,
    title: '2. How to Ask for a Refund',
    body: [
      `Email us at ${EMAIL} within 7 days of the payment. Write the phone number of your IndooChat account, the date of the payment and, if you have it, the payment reference number.`,
      'Never send us your OTP, PIN, card number or UPI PIN. We do not need them.',
    ],
  },
  {
    icon: Clock,
    title: '3. When the Money Comes Back',
    body: [
      'We start the refund within 2 working days of your email. The money goes back to the account or card you paid with, usually within 5 to 7 working days after that. The exact time depends on your bank.',
    ],
  },
  {
    icon: Banknote,
    title: '4. Failed or Double Payments',
    body: [
      'If money was deducted but your plan did not start, or you were charged twice for the same plan, write to us at any time. The 7-day limit does not apply, and we return the full amount.',
    ],
  },
  {
    icon: Ban,
    title: '5. Cancelling Your Plan',
    body: [
      'A plan bought in the Android app is one payment for 30 days. It does not renew by itself, so there is nothing to cancel.',
      'If you turned on autopay on IndooChat Web, you can cancel it at any time on the plan screen. No more payments are taken, and your plan stays active until the days you paid for are over.',
    ],
  },
  {
    icon: RotateCcw,
    title: '6. After 7 Days',
    body: [
      'After 7 days, a payment for a plan that worked is not refunded. You can keep using the plan until its 30 days are over.',
    ],
  },
];

const RefundPolicyPage = () => (
  <div className="bg-slate-50 min-h-screen pt-24 pb-20 font-body">
    <section className="pt-20 pb-32 px-6 bg-brand-blue">
      <div className="container mx-auto max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-white hover:underline font-medium mb-8">
          <ArrowLeft size={20} /> Back to Home
        </Link>
        <h1 className="font-heading font-extrabold text-4xl md:text-6xl text-white leading-tight mb-6">
          Refund &amp; Cancellation Policy
        </h1>
        <p className="text-lg md:text-xl text-white max-w-2xl leading-relaxed font-medium">
          For the <span className="notranslate">IndooChat</span> Translation Plan. Not happy with it? Ask within 7 days and get your money back. Last updated: 31 December 2026.
        </p>
      </div>
    </section>

    <section className="px-6 -mt-16">
      <div className="container mx-auto max-w-4xl bg-white rounded-[2rem] shadow-xl border border-slate-200 p-6 md:p-12">
        <ScrollReveal direction="up">
          <div className="space-y-10">
            {sections.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-11 h-11 bg-blue-50 text-brand-blue rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={22} />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-slate-900">{title}</h2>
                </div>
                {body.map(text => (
                  <p key={text} className="text-slate-600 leading-relaxed mb-3">{text}</p>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-wrap items-center gap-4">
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Refund request')}`} className="inline-flex items-center gap-2 bg-brand-blue text-white px-7 py-3 rounded-full font-bold hover:bg-slate-900 transition-colors">
              <Mail size={18} /> Ask for a Refund
            </a>
            <Link to="/pricing" className="inline-block py-3 text-brand-blue font-bold hover:underline">See Pricing</Link>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            <span className="notranslate">IndooChat</span> is run by <span className="notranslate">Jai Shree Ram International Pvt Ltd</span>, India.
          </p>
        </ScrollReveal>
      </div>
    </section>
  </div>
);

export default RefundPolicyPage;
