import { useState } from 'react';
import { ContactSend } from './contact-send';
import { useLanguage } from './language';

export function FooterContact() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [review, setReview] = useState(false);
  return <section className="footer-contact" aria-labelledby="footer-contact-title">
    <div><span className="mini-label">{t('A direct line to Moodiac')}</span><h2 id="footer-contact-title">{t('Something on your mind?')}</h2><p>{t('A quick question, a new idea, or a project to discuss. Send a message right here.')}</p><a className="text-link" href="mailto:info@moodiac.com">info@moodiac.com</a></div>
    <form onSubmit={(e) => { e.preventDefault(); setReview(true); }}>
      <div className="footer-contact-fields"><label htmlFor="footer-name">{t('Your name')}<input aria-label={t('Your name')} id="footer-name" required minLength={2} maxLength={100} autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); setReview(false); }} /></label>
      <label htmlFor="footer-email">{t('Your email')}<input aria-label={t('Your email')} id="footer-email" required type="email" maxLength={200} autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setReview(false); }} /></label></div>
      <label htmlFor="footer-message">{t('Your message')}<textarea aria-label={t('Your message')} id="footer-message" required minLength={10} maxLength={4000} rows={4} value={message} onChange={(e) => { setMessage(e.target.value); setReview(false); }} /></label>
      {review ? <ContactSend name={name} email={email} message={message} source="footer" /> : <button className="button" type="submit">{t('Continue to send')}</button>}
    </form>
  </section>;
}