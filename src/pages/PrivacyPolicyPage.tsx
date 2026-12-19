import React from 'react';
import { Link } from 'react-router-dom';

const LAST_UPDATED = '14 December 2026';
const CONTACT_EMAIL = 'Indoochat@gmail.com';

const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="mb-10">
    <h2 className="font-heading font-bold text-2xl text-slate-900 mb-4">{title}</h2>
    <div className="space-y-3 text-slate-700 leading-relaxed">{children}</div>
  </section>
);

const PrivacyPolicyPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-16 font-body">
      <div className="container mx-auto max-w-3xl px-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
          <h1 className="font-heading font-extrabold text-4xl text-slate-900 mb-2">Privacy Policy</h1>
          <p className="text-slate-500 mb-8">Last updated: {LAST_UPDATED}</p>

          <p className="text-slate-700 leading-relaxed mb-10">
            This policy explains what information the IndooChat app and service ("IndooChat", "we", "us") collect,
            how we use it, who we share it with, and the choices you have. IndooChat is operated by Global Indoo Technologies (OPC) Private Limited, Gurugram, Haryana, India. By using IndooChat you agree to this policy.
          </p>

          <Section id="collect" title="1. Information we collect">
            <p><strong>Account information.</strong> Your mobile phone number (used to create and verify your account),
              and the profile name, profile photo and "about" text you choose to add.</p>
            <p><strong>Contacts.</strong> If you allow access to your address book, the app sends the phone numbers in it,
              and the names you saved for them, to our servers so we can show which of your contacts use IndooChat.
              We store the resulting contact list for your account. You can deny contacts access in your device settings.</p>
            <p><strong>Messages and calls.</strong> Personal and group messages, photos, videos, voice notes and documents
              you send in chats are end-to-end encrypted on your device. Our servers only relay and temporarily hold the
              encrypted content until it is delivered; we cannot read it. We do keep delivery metadata (such as sender,
              recipient, time and delivery/read status) to operate the service. Calls are connected through our call
              servers; we keep a call history record (participants, time, duration and type).</p>
            <p><strong>Status updates, profile photos and group photos.</strong> These are not end-to-end encrypted.
              They are stored on our servers and are automatically scanned for unsafe content (see Section 4).</p>
            <p><strong>Translation.</strong> By default messages are translated on your device. If you choose online or
              "Smart" translation for a message, the text of that message is sent to our translation servers to be
              translated. The translated result may be kept, encrypted, in a temporary cache for up to 7 days.</p>
            <p><strong>Location.</strong> Only when you choose to share it. A single shared location is sent inside the
              encrypted message. While you share <em>live</em> location, your coordinates are sent to our servers so
              the people in that chat can see your position until you stop sharing or the time you chose runs out.</p>
            <p><strong>Device and usage information.</strong> Device identifiers, device model and operating system,
              app version, push notification tokens, IP addresses used to sign in, online/last-seen status, and
              crash reports and diagnostic logs.</p>
            <p><strong>Safety information.</strong> Reports you submit, accounts you block, and moderation results.</p>
          </Section>

          <Section id="use" title="2. How we use information">
            <ul className="list-disc pl-6 space-y-2">
              <li>To create and secure your account and verify your phone number.</li>
              <li>To deliver messages, calls, status updates and notifications.</li>
              <li>To find your contacts who use IndooChat.</li>
              <li>To translate messages when you request it.</li>
              <li>To keep users safe: detect spam, fraud and abuse, scan non-encrypted media for unsafe content, and act on reports.</li>
              <li>To fix crashes, measure performance and improve the service.</li>
              <li>To comply with legal obligations.</li>
            </ul>
            <p>We do not sell your personal information and we do not show ads.</p>
          </Section>

          <Section id="share" title="3. Who we share information with">
            <p>We share information only with service providers that help us run IndooChat, under contracts that limit
              their use of it:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>MSG91</strong> – sends the SMS verification code to your phone number.</li>
              <li><strong>Google Firebase</strong> – push notifications (Cloud Messaging) and crash reporting (Crashlytics).</li>
              <li><strong>Google Cloud</strong> – Cloud Vision for safety scanning of non-encrypted images; Google Translate for some online translations; Google Maps to display locations.</li>
              <li><strong>Bhashini</strong> (Government of India language platform) – for some online translations.</li>
              <li><strong>Cloudflare</strong> – storage of media files (end-to-end encrypted chat media is stored only in encrypted form).</li>
              <li><strong>Hosting providers</strong> – servers that run our service.</li>
            </ul>
            <p>We may also disclose information if required by law, to respond to valid legal process, or to protect
              the safety of our users or the public. Because chat content is end-to-end encrypted, we cannot provide
              its contents.</p>
          </Section>

          <Section id="moderation" title="4. Safety scanning">
            <p>Media that is not end-to-end encrypted (such as status updates and profile photos) is automatically
              checked for adult, violent or otherwise unsafe content before it is shown to others. Content that breaks
              our rules may be removed.</p>
          </Section>

          <Section id="retention" title="5. How long we keep information">
            <ul className="list-disc pl-6 space-y-2">
              <li>Encrypted messages that cannot be delivered expire from our servers after 30 days. Message metadata is kept for up to 30 days.</li>
              <li>Cached translations are kept for up to 7 days.</li>
              <li>Account, profile and contact information is kept while your account is active.</li>
              <li>After you delete your account, your profile is removed immediately and remaining records are deleted within 30 days, except where we must keep them longer by law or for safety (for example, records of abuse reports).</li>
            </ul>
          </Section>

          <Section id="security" title="6. Security">
            <p>Chats use end-to-end encryption. Calls are encrypted in transit between your device and our call servers, but
              are not end-to-end encrypted. All traffic to our servers uses TLS. No system is perfectly
              secure, but we work to protect your information and limit who on our team can access it.</p>
          </Section>

          <Section id="rights" title="7. Your choices and rights">
            <ul className="list-disc pl-6 space-y-2">
              <li>Edit your profile name, photo and about text in the app at any time.</li>
              <li>Turn off contacts, location, camera, microphone or notification access in your device settings.</li>
              <li>Control who sees your last seen, profile photo and status in the app's privacy settings.</li>
              <li>Request a copy of your data or deletion of your account by writing to us.</li>
            </ul>
            <p>To delete your account and data, see <Link to="/delete-account" className="text-brand-blue underline">Delete your IndooChat account</Link>.</p>
          </Section>

          <Section id="children" title="8. Children">
            <p>IndooChat is not intended for children under 13, and users must meet the minimum age required in their
              country. If you believe a child has created an account, contact us and we will delete it.</p>
          </Section>

          <Section id="transfers" title="9. Where information is processed">
            <p>We are based in India. Some service providers listed above may process information in other countries.</p>
          </Section>

          <Section id="changes" title="10. Changes to this policy">
            <p>We may update this policy. We will change the "last updated" date above and, for significant changes,
              notify you in the app.</p>
          </Section>

          <Section id="contact" title="11. Contact us">
            <p>Global Indoo Technologies (OPC) Private Limited<br />H.No. 103FF, GH-4, Sector-31, Gurugram, Haryana 122001, India<br />Email: <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-blue underline">{CONTACT_EMAIL}</a></p>
          </Section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
