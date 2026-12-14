import { Link } from 'wouter';
import { useEffect, useState } from 'react';
import { useContactToken, useSubmitLead } from '../queries/leads';
import { useLanguage } from './language';

export function ContactSend({ name, email, company = '', message, services = [], details = '', source, valid = true }: { name: string; email: string; company?: string; message: string; services?: string[]; details?: string; source: 'main' | 'footer'; valid?: boolean }) {
  const { language, t } = useLanguage();
  const token = useContactToken();
  const submit = useSubmitLead();
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [requestId] = useState(() => crypto.randomUUID());
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(false);
    if (!token.data) return;
    const delay = Math.max(0, Number(token.data.token.split('.')[0]) + 1600 - Date.now());
    const timer = window.setTimeout(() => setReady(true), delay);
    return () => window.clearTimeout(timer);
  }, [token.data]);
  if (submit.isSuccess) return <output className="contact-status" aria-live="polite">
    <h3>{t('Your enquiry has been saved.')}</h3>
    <p>{t(submit.data.notification === 'provider_accepted' ? 'The email provider accepted the notification for Moodiac. Keep your reference below.' : 'Email notification is pending. Your enquiry is safely stored, but for an immediate conversation please also email info@moodiac.com.')}</p>
    <p className="small">{t('Reference:')} <code>{submit.data.id}</code></p>
    <p className="small muted">{t('This is an enquiry, not an approved project brief. We agree scope before work begins.')}</p>
  </output>;
  return <div className="contact-send">
    <label className="consent-label"><input type="checkbox" aria-label={t('I agree that Moodiac stores my details and message to respond to this enquiry. No marketing signup.')} checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>{t('I agree that Moodiac stores my details and message to respond to this enquiry. No marketing signup.')}</span></label>
    <p className="small muted">{t('Your details are stored only to answer this enquiry. Access or deletion: info@moodiac.com.')} <Link href="/privacy">{t('Privacy policy')}</Link></p>
    <div className="contact-honeypot" aria-hidden="true"><label htmlFor={`${source}-website-field`}>Website<input aria-label="Website" id={`${source}-website-field`} tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label></div>
    {(token.isLoading || (!!token.data && !ready)) && <output>{t('Preparing secure form…')}</output>}
    {token.isError && <p role="alert">{t('The form is unavailable. Please email info@moodiac.com or try again.')} <button type="button" className="text-link" onClick={() => token.refetch()}>{t('Try again')}</button></p>}
    {submit.isError && <p role="alert">{t('We could not confirm your enquiry. Please try again or email info@moodiac.com.')} {t('Repeated submissions may be temporarily limited.')}</p>}
    <button type="button" className="button" disabled={!valid || !consent || !token.data || !ready || submit.isPending} onClick={() => submit.mutate({ requestId, token: token.data!.token, name, email, company, message, services, details, language, source, consent: true, website })}>
      {t(submit.isPending ? 'Sending enquiry…' : 'Send enquiry')}
    </button>
  </div>;
}