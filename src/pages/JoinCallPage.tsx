import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Check, Copy, Phone } from 'lucide-react';
import { PLAY_STORE_URL } from '../data/storeLinks';

/**
 * Landing page of a call link (/call/CODE). With the app installed the phone
 * normally opens the app instead (see public/.well-known); this page is for
 * everybody else, and for links opened inside another app's browser.
 */
const JoinCallPage = () => {
  const code = (useParams().code ?? '').toUpperCase();
  const valid = /^[A-Z0-9]{10}$/.test(code);
  const link = `https://www.indoochat.com/call/${code}`;
  const [copied, setCopied] = useState(false);
  const onPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  // Call links are private: keep them out of search results.
  useEffect(() => {
    const title = document.title;
    document.title = 'Join a call on IndooChat';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => {
      document.title = title;
      meta.remove();
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the link is on the page to select by hand.
    }
  };

  return (
    <div className="bg-slate-50 min-h-[80vh] pt-32 pb-16 px-6 font-body">
      <div className="mx-auto max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center text-slate-700">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-green text-white">
          <Phone className="h-7 w-7" aria-hidden />
        </div>
        {valid ? (
          <>
            <h1 className="font-heading font-extrabold text-3xl text-slate-900 mb-2">Join the call</h1>
            <p className="mb-6">
              {onPhone
                ? 'You have been invited to a call on IndooChat.'
                : 'You have been invited to a call on IndooChat. Open this link on your phone to join.'}
            </p>
            {onPhone && (
              <a
                href={`indoochat://call/${code}`}
                className="mb-3 block w-full rounded-xl bg-brand-blue px-6 py-4 font-bold text-white active:scale-[0.98] transition-transform"
              >
                Open in IndooChat
              </a>
            )}
            <button
              type="button"
              onClick={copy}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-6 py-4 font-bold text-slate-900 active:scale-[0.98] transition-transform"
            >
              {copied ? <Check className="h-5 w-5" aria-hidden /> : <Copy className="h-5 w-5" aria-hidden />}
              {copied ? 'Copied' : 'Copy link'}
            </button>
            <p className="notranslate mt-3 break-all text-sm text-slate-500">{link}</p>
            <div className="mt-8 border-t border-slate-200 pt-6 text-sm">
              <p className="mb-2">
                If the app does not open, go to Calls in IndooChat, tap "Join with a link" and paste the link.
              </p>
              <p>
                Don't have the app?{' '}
                <a href={PLAY_STORE_URL} className="text-brand-blue underline">Get it on Google Play</a>
              </p>
            </div>
          </>
        ) : (
          <>
            <h1 className="font-heading font-extrabold text-3xl text-slate-900 mb-2">This call link isn't valid</h1>
            <p>Part of the link may be missing. Ask for the link again.</p>
          </>
        )}
      </div>
    </div>
  );
};

export default JoinCallPage;
