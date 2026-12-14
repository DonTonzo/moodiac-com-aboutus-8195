import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from './language';
import { runableQr, runableReferralUrl } from '../lib/runable';

export function RunableLink({ children, className = 'button' }: { children: string; className?: string }) {
  const { t } = useLanguage();
  return (
    <a className={className} href={runableReferralUrl} target="_blank" rel="sponsored noopener" data-referral="runable">
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
      <span className="sr-only">{t('(opens in a new tab)')}</span>
    </a>
  );
}

export function RunableDisclosure() {
  const { t } = useLanguage();
  return <p className="runable-disclosure"><b>{t('Referral link.')}</b>{' '}{t('If you sign up or upgrade, Moodiac may receive credits or a commission, at no extra cost to you. Your free way to say thanks.')}</p>;
}

export function RunableQr({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  return (
    <a className={`runable-qr ${compact ? 'compact' : ''}`} href={runableReferralUrl} target="_blank" rel="sponsored noopener" data-referral="runable-qr">
      <img src={runableQr} width={37} height={37} alt={t('QR code: start free with Runable')} />
      <span>
        <b>{t('Scan. Start free.')}</b>
        <small>runable.com</small>
      </span>
    </a>
  );
}
