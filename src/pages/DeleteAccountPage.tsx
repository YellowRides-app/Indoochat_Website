import React from 'react';
import { Link } from 'react-router-dom';

const CONTACT_EMAIL = 'Indoochat@gmail.com';
const MAIL_SUBJECT = encodeURIComponent('Delete my IndooChat account');

const DeleteAccountPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-16 font-body">
      <div className="container mx-auto max-w-3xl px-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12 space-y-8 text-slate-700 leading-relaxed">
          <div>
            <h1 className="font-heading font-extrabold text-4xl text-slate-900 mb-2">Delete your IndooChat account</h1>
            <p>IndooChat by Global Indoo Technologies (OPC) Private Limited</p>
          </div>

          <section>
            <h2 className="font-heading font-bold text-2xl text-slate-900 mb-3">How to request deletion</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li>
                Send an email to{' '}
                <a href={`mailto:${CONTACT_EMAIL}?subject=${MAIL_SUBJECT}`} className="text-brand-blue underline">{CONTACT_EMAIL}</a>{' '}
                with the subject "Delete my IndooChat account".
              </li>
              <li>Include the phone number registered with IndooChat, with country code.</li>
              <li>We will check that the request comes from the account owner, delete the account within 7 days, and reply by email to confirm.</li>
            </ol>
          </section>

          <section>
            <h2 className="font-heading font-bold text-2xl text-slate-900 mb-3">What is deleted</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Your profile name, profile photo and about text are removed immediately, and your phone number is unlinked from the account.</li>
              <li>You are signed out on all devices; your encryption keys and notification tokens are deleted.</li>
              <li>Your contact list, status updates, group memberships and remaining messages on our servers are deleted within 30 days.</li>
              <li>Messages already delivered to other people stay on their devices, because they are stored there, not on our servers.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading font-bold text-2xl text-slate-900 mb-3">What we keep</h2>
            <p>
              We may keep limited records for up to 30 days after deletion, and longer only where the law requires it or
              to handle abuse reports and prevent fraud (for example, the report itself and the action taken).
            </p>
          </section>

          <p>
            See our <Link to="/privacy" className="text-brand-blue underline">Privacy Policy</Link> for more details.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DeleteAccountPage;
