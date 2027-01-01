import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import ScrollReveal from '../components/ui/ScrollReveal';

const free = [
  'Messages, photos, videos and files',
  'Voice and video calls',
  'Groups, communities and status',
  'No ads',
];

const paid = [
  '45,000 characters in every recharge, about 1,500 everyday messages',
  '400+ languages, with every major Indian language',
  'Incoming messages translated into your language',
  'No monthly charge and no end date',
  'Full refund within 7 days',
];

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-3 text-slate-600">
    {items.map(item => (
      <li key={item} className="flex items-start gap-3">
        <Check size={20} className="text-brand-green flex-shrink-0 mt-0.5" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const PricingPage = () => (
  <div className="bg-slate-50 min-h-screen pt-24 pb-20 font-body">
    <section className="pt-20 pb-32 px-6 bg-brand-blue">
      <div className="container mx-auto max-w-4xl">
        <Link to="/" className="inline-flex items-center gap-2 text-white hover:underline font-medium mb-8">
          <ArrowLeft size={20} /> Back to Home
        </Link>
        <h1 className="font-heading font-extrabold text-4xl md:text-6xl text-white leading-tight mb-6">Pricing</h1>
        <p className="text-lg md:text-xl text-white max-w-2xl leading-relaxed font-medium">
          Chats and calls are free. Pay only if you want translation after the free trial.
        </p>
      </div>
    </section>

    <section className="px-6 -mt-16">
      <div className="container mx-auto max-w-4xl">
        <ScrollReveal direction="up">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-[2rem] shadow-xl border border-slate-200 p-6 md:p-10">
              <h2 className="text-xl font-bold text-slate-900 mb-2">Chats and Calls</h2>
              <p className="mb-6"><span className="text-4xl font-extrabold text-slate-900">Free</span></p>
              <List items={free} />
            </div>
            <div className="bg-white rounded-[2rem] shadow-xl border-2 border-brand-blue p-6 md:p-10">
              <h2 className="text-xl font-bold text-slate-900 mb-2">Translation Recharge</h2>
              <p className="mb-2">
                <span className="text-4xl font-extrabold text-slate-900">₹99</span>
                <span className="text-slate-600 font-medium"> per recharge</span>
              </p>
              <p className="text-brand-green font-bold mb-6">First 3 days free, up to 4,500 characters</p>
              <List items={paid} />
            </div>
          </div>
          <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 text-slate-600 leading-relaxed space-y-3">
            <p>The free trial starts with your first translation. It ends after 3 days or 4,500 characters, whichever comes first. After that, recharge to keep translating.</p>
            <p>When your 45,000 characters run out, recharge again. If you recharge earlier, the new characters are added to the ones you have left.</p>
            <p>On Android and the web in India, a recharge also turns on Auto Recharge: when 5,000 characters are left, ₹99 is taken by itself for the next recharge. You are told at least 24 hours before, and you can turn it off at any time.</p>
            <p>The price is for accounts with an Indian phone number, in Indian rupees. To buy, open Translation Recharge in the Android app or on IndooChat Web.</p>
            <p>
              Read our <Link to="/refund-policy" className="text-brand-blue font-bold underline">Refund &amp; Cancellation Policy</Link> and <Link to="/terms" className="text-brand-blue font-bold underline">Terms of Service</Link>, or <Link to="/contact" className="text-brand-blue font-bold underline">contact us</Link>.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </div>
);

export default PricingPage;
