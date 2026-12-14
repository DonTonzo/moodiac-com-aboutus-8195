import type { SiteLanguage } from './seo';

export type LegalPage = 'imprint' | 'privacy' | 'terms';
export type LegalSection = { h: string; p?: string[]; list?: string[] };
export type LegalDoc = { title: string; lead: string; sections: LegalSection[] };

export const legalRoutes: Record<LegalPage, string> = { imprint: '/imprint', privacy: '/privacy', terms: '/terms' };
export const legalUpdated = { de: 'Stand: November 2026', en: 'Last updated: November 2026', el: 'Τελευταία ενημέρωση: Νοέμβριος 2026' } as const;
export const legalBinding = { de: '', en: 'Translation for convenience. The German version is legally binding.', el: 'Μετάφραση για διευκόλυνση. Νομικά δεσμευτική είναι η γερμανική έκδοση.' } as const;
export const legalNav = {
  de: { imprint: 'Impressum', privacy: 'Datenschutz', terms: 'AGB', label: 'Rechtliches' },
  en: { imprint: 'Imprint', privacy: 'Privacy', terms: 'Terms', label: 'Legal' },
  el: { imprint: 'Στοιχεία', privacy: 'Απόρρητο', terms: 'Όροι', label: 'Νομικά' },
} as const;

const ADDRESS = ['Antonios Fourkiotis · moodiac', 'Martin-Festl-Ring 7', '85609 Aschheim', 'Deutschland'];
const ADDRESS_EN = ['Antonios Fourkiotis · moodiac', 'Martin-Festl-Ring 7', '85609 Aschheim', 'Germany'];
const ADDRESS_EL = ['Antonios Fourkiotis · moodiac', 'Martin-Festl-Ring 7', '85609 Aschheim', 'Γερμανία'];
export const PHONE = '+30 690 604 6331';
export const EMAIL = 'info@moodiac.com';

export const legal: Record<SiteLanguage, Record<LegalPage, LegalDoc>> = {
  de: {
    imprint: {
      title: 'Impressum',
      lead: 'Angaben gemäß § 5 DDG.',
      sections: [
        { h: 'Anbieter', p: ADDRESS },
        { h: 'Kontakt', list: [`E-Mail: ${EMAIL}`, `Telefon / WhatsApp: ${PHONE}`] },
        { h: 'Tätigkeit', p: ['Freiberuflich tätig in Design, Webentwicklung, Content und Marketing.'] },
        { h: 'Umsatzsteuer', p: ['Kleinunternehmer gemäß § 19 UStG. Es wird keine Umsatzsteuer berechnet und ausgewiesen.'] },
        { h: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV', p: ['Antonios Fourkiotis, Anschrift wie oben.'] },
        { h: 'Verbraucherstreitbeilegung', p: ['Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.'] },
        { h: 'Haftung für Links', p: ['Diese Website enthält Links zu externen Websites. Für deren Inhalte sind ausschließlich die jeweiligen Betreiber verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir solche Links umgehend.'] },
        { h: 'Urheberrecht', p: ['Texte, Gestaltung, Bilder und Projekte auf dieser Website sind urheberrechtlich geschützt. Jede Verwendung außerhalb der Grenzen des Urheberrechts bedarf unserer schriftlichen Zustimmung.'] },
      ],
    },
    privacy: {
      title: 'Datenschutzerklärung',
      lead: 'Wir verarbeiten nur die Daten, die für den Betrieb dieser Website und die Beantwortung deiner Anfrage nötig sind. Keine Werbe-Cookies, kein Tracking über Websites hinweg, kein Verkauf von Daten.',
      sections: [
        { h: '1. Verantwortlicher', p: [...ADDRESS, `E-Mail: ${EMAIL}`] },
        { h: '2. Hosting und Server-Logfiles', p: ['Die Website, ihre Datenbank und Infrastruktur werden von Runable (runable.com) bereitgestellt. Beim Aufruf werden technisch notwendige Daten verarbeitet: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser, Betriebssystem und Referrer. Das dient der Auslieferung und Sicherheit der Website (Art. 6 Abs. 1 lit. f DSGVO). Mit dem Anbieter besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO). Werden Daten außerhalb der EU/des EWR verarbeitet, geschieht das auf Grundlage geeigneter Garantien (Art. 44 ff. DSGVO, z. B. EU-Standardvertragsklauseln).'] },
        { h: '3. Reichweitenmessung ohne Cookies', p: ['Wir nutzen eine datensparsame Besucherstatistik der Plattform (Runable Analytics / OneDollarStats). Sie setzt keine Cookies und erstellt keine Nutzerprofile. Erfasst werden aggregierte Angaben wie aufgerufene Seiten, Referrer, Gerätetyp und Land. Rechtsgrundlage ist unser berechtigtes Interesse an einer verbesserten Website (Art. 6 Abs. 1 lit. f DSGVO).'] },
        { h: '4. Einstellungen auf deinem Gerät', p: ['Farbschema, Sprache und Anzeigewährung werden im lokalen Speicher deines Browsers (localStorage) abgelegt und nicht an uns übertragen. Das ist für die von dir gewünschte Funktion unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst die Daten jederzeit in deinem Browser löschen.'] },
        { h: '5. Kontaktformular und E-Mail', p: ['Wenn du uns schreibst, verarbeiten wir Name, E-Mail-Adresse, optional Unternehmen, deine Nachricht und gewählte Leistungen, um deine Anfrage zu beantworten und ein Angebot vorzubereiten (Art. 6 Abs. 1 lit. b und lit. a DSGVO). Die Anfrage wird in der Projektdatenbank gespeichert. Eine Benachrichtigung geht über den E-Mail-Dienst Resend (Resend, Inc., USA; zertifiziert nach dem EU-U.S. Data Privacy Framework) an info@moodiac.com. Zum Schutz vor Missbrauch speichern wir außerdem einen pseudonymisierten Prüfwert (Hash) deiner E-Mail-Adresse.', 'Wir löschen Anfragen, sobald sie erledigt sind, spätestens 12 Monate nach dem letzten Kontakt, sofern keine gesetzlichen Aufbewahrungspflichten bestehen (z. B. 6 bzw. 8 Jahre für Geschäftsbriefe und Rechnungen nach HGB/AO). Deine Einwilligung kannst du jederzeit per E-Mail widerrufen.'] },
        { h: '6. Links zu sozialen Netzwerken', p: ['Instagram und Facebook sind nur verlinkt, nicht eingebettet. Erst wenn du einen Link anklickst, gelangst du zum jeweiligen Anbieter (Meta Platforms Ireland Ltd.), dessen Datenschutzerklärung dann gilt.'] },
        { h: '7. Schriftarten', p: ['Alle Schriften werden lokal von unserem Server geladen. Es besteht keine Verbindung zu Google Fonts oder anderen Schriftdiensten.'] },
        { h: '8. Deine Rechte', p: ['Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21 DSGVO). Eine Einwilligung kannst du jederzeit mit Wirkung für die Zukunft widerrufen. Schreib uns dafür an info@moodiac.com.', 'Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach.'] },
        { h: '9. Pflicht zur Bereitstellung', p: ['Du musst uns keine Daten geben. Ohne Name und E-Mail-Adresse können wir eine Anfrage aber nicht beantworten. Eine automatisierte Entscheidungsfindung findet nicht statt.'] },
        { h: '10. Änderungen', p: ['Wir passen diese Erklärung an, sobald neue Funktionen wie Terminbuchung oder Online-Zahlung hinzukommen.'] },
      ],
    },
    terms: {
      title: 'Allgemeine Geschäftsbedingungen',
      lead: 'Für alle Aufträge an Antonios Fourkiotis · moodiac (im Folgenden „moodiac“).',
      sections: [
        { h: '§ 1 Geltungsbereich', p: ['Diese AGB gelten für alle Verträge über Design-, Web-, Content- und Marketingleistungen zwischen moodiac und Kundinnen und Kunden, Verbrauchern wie Unternehmern. Abweichende Bedingungen gelten nur, wenn moodiac ihnen schriftlich zustimmt.'] },
        { h: '§ 2 Angebot und Vertragsschluss', p: ['Preise auf der Website sind Startpreise und kein bindendes Angebot. Ein Vertrag kommt zustande, wenn moodiac ein individuelles Angebot oder Briefing schriftlich bestätigt (E-Mail genügt) oder eine Online-Buchung abgeschlossen wird.'] },
        { h: '§ 3 Leistungsumfang und Mitwirkung', p: ['Der Umfang ergibt sich aus Angebot und Briefing. Der Kunde liefert benötigte Inhalte (Texte, Bilder, Logos, Zugänge) rechtzeitig und stellt sicher, dass er die Rechte daran besitzt. Verzögerungen durch fehlende Mitwirkung verlängern vereinbarte Termine entsprechend.'] },
        { h: '§ 4 Korrekturen und Änderungen', p: ['Enthalten sind die im Angebot genannten Korrekturschleifen. Weitere Änderungen oder Erweiterungen werden nach vorheriger Absprache gesondert berechnet.'] },
        { h: '§ 5 Preise und Zahlung', p: ['Gemäß § 19 UStG wird keine Umsatzsteuer berechnet; alle Preise sind Endpreise. Sofern nicht anders vereinbart, sind 50 % bei Auftrag und 50 % bei Fertigstellung fällig. Monatliche Leistungen werden im Voraus berechnet. Rechnungen sind innerhalb von 14 Tagen ohne Abzug zahlbar. Der kostenlose Brand-Audit ist unverbindlich.'] },
        { h: '§ 6 Abnahme', p: ['Der Kunde prüft die Leistung innerhalb von 14 Tagen nach Übergabe. Meldet er in dieser Zeit keine wesentlichen Mängel oder nutzt er die Leistung produktiv, gilt sie als abgenommen.'] },
        { h: '§ 7 Nutzungsrechte', p: ['Nach vollständiger Zahlung erhält der Kunde die Nutzungsrechte für den vereinbarten Zweck: für Logos und Markenzeichen ausschließlich, im Übrigen einfach, zeitlich und räumlich unbeschränkt. Entwürfe und nicht gewählte Konzepte bleiben bei moodiac. Für Material Dritter (Schriften, Stock, Software) gelten deren Lizenzen. moodiac darf die Arbeit als Referenz zeigen, sofern nichts anderes vereinbart ist.'] },
        { h: '§ 8 Laufende Leistungen', p: ['Monatliche Leistungen (z. B. Pflege, Social Media, Ads-Betreuung) laufen jeweils einen Monat und verlängern sich automatisch. Sie sind mit einer Frist von 14 Tagen zum Monatsende kündbar, sofern nichts anderes vereinbart ist.'] },
        { h: '§ 9 Haftung', p: ['moodiac haftet unbeschränkt bei Vorsatz, grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder Gesundheit und nach dem Produkthaftungsgesetz. Bei einfacher Fahrlässigkeit haftet moodiac nur für die Verletzung wesentlicher Vertragspflichten, begrenzt auf den vorhersehbaren, vertragstypischen Schaden. Bestimmte Rankings, Reichweiten oder Umsätze werden nicht geschuldet.'] },
        { h: '§ 10 Widerrufsrecht für Verbraucher', p: ['Verbraucher haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses. Um dein Widerrufsrecht auszuüben, musst du uns (Antonios Fourkiotis · moodiac, Martin-Festl-Ring 7, 85609 Aschheim, info@moodiac.com) mittels einer eindeutigen Erklärung (z. B. E-Mail) über deinen Entschluss informieren. Zur Wahrung der Frist reicht die rechtzeitige Absendung.', 'Folgen des Widerrufs: Wir erstatten alle Zahlungen unverzüglich, spätestens binnen vierzehn Tagen ab Eingang des Widerrufs, über dasselbe Zahlungsmittel. Hast du verlangt, dass die Leistung während der Widerrufsfrist beginnt, zahlst du einen angemessenen Betrag für den bis zum Widerruf erbrachten Anteil.', 'Das Widerrufsrecht erlischt, wenn wir die Leistung vollständig erbracht haben und du vorher ausdrücklich zugestimmt und bestätigt hast, dass du dein Widerrufsrecht bei vollständiger Vertragserfüllung verlierst.', 'Muster-Widerrufsformular: „An Antonios Fourkiotis · moodiac, Martin-Festl-Ring 7, 85609 Aschheim, info@moodiac.com: Hiermit widerrufe(n) ich/wir den von mir/uns abgeschlossenen Vertrag über die Erbringung der folgenden Dienstleistung (…) — Bestellt am (…) — Name, Anschrift — Datum.“'] },
        { h: '§ 11 Schlussbestimmungen', p: ['Es gilt deutsches Recht unter Ausschluss des UN-Kaufrechts. Bei Verbrauchern gilt diese Rechtswahl nur, soweit zwingende Verbraucherschutzvorschriften des Wohnsitzstaates nicht entzogen werden. Gerichtsstand für Kaufleute und juristische Personen des öffentlichen Rechts ist München. Sollte eine Bestimmung unwirksam sein, bleiben die übrigen wirksam.'] },
      ],
    },
  },
  en: {
    imprint: {
      title: 'Imprint',
      lead: 'Information pursuant to § 5 DDG (German Digital Services Act).',
      sections: [
        { h: 'Provider', p: ADDRESS_EN },
        { h: 'Contact', list: [`Email: ${EMAIL}`, `Phone / WhatsApp: ${PHONE}`] },
        { h: 'Profession', p: ['Freelancer (Freiberufler) in design, web development, content and marketing.'] },
        { h: 'VAT', p: ['Small business under § 19 UStG. No VAT is charged or shown.'] },
        { h: 'Responsible for content (§ 18 (2) MStV)', p: ['Antonios Fourkiotis, address as above.'] },
        { h: 'Consumer dispute resolution', p: ['We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.'] },
        { h: 'External links', p: ['This website links to external sites. Their operators alone are responsible for their content. We remove such links promptly once we learn of any infringement.'] },
        { h: 'Copyright', p: ['Texts, design, images and projects on this website are protected by copyright. Any use beyond the limits of copyright law requires our written consent.'] },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      lead: 'We only process the data needed to run this website and answer your enquiry. No advertising cookies, no cross-site tracking, no selling of data.',
      sections: [
        { h: '1. Controller', p: [...ADDRESS_EN, `Email: ${EMAIL}`] },
        { h: '2. Hosting and server logs', p: ['The website, its database and infrastructure are provided by Runable (runable.com). When you visit, technically necessary data is processed: IP address, date and time, page visited, browser, operating system and referrer. This serves delivery and security of the site (Art. 6 (1) (f) GDPR). A data processing agreement is in place (Art. 28 GDPR). Where data is processed outside the EU/EEA, this is based on appropriate safeguards (Art. 44 ff. GDPR, e.g. EU standard contractual clauses).'] },
        { h: '3. Cookieless statistics', p: ['We use the platform’s privacy-friendly visitor statistics (Runable Analytics / OneDollarStats). It sets no cookies and builds no user profiles. It records aggregated data such as pages viewed, referrer, device type and country. Legal basis: our legitimate interest in improving the website (Art. 6 (1) (f) GDPR).'] },
        { h: '4. Settings on your device', p: ['Colour scheme, language and display currency are stored in your browser’s local storage and are not sent to us. This is strictly necessary for the function you request (§ 25 (2) no. 2 TDDDG). You can delete it in your browser at any time.'] },
        { h: '5. Contact form and email', p: ['When you contact us, we process your name, email address, optional company, message and selected services to answer your enquiry and prepare an offer (Art. 6 (1) (b) and (a) GDPR). The enquiry is stored in the project database. A notification is sent to info@moodiac.com via the email service Resend (Resend, Inc., USA; certified under the EU-U.S. Data Privacy Framework). To prevent abuse we also store a hashed value of your email address.', 'We delete enquiries once they are settled, at the latest 12 months after the last contact, unless statutory retention periods apply (e.g. 6 or 8 years for business letters and invoices under German commercial and tax law). You can withdraw your consent at any time by email.'] },
        { h: '6. Links to social networks', p: ['Instagram and Facebook are linked, not embedded. Only when you click a link are you taken to the provider (Meta Platforms Ireland Ltd.), whose privacy policy then applies.'] },
        { h: '7. Fonts', p: ['All fonts are served from our own server. There is no connection to Google Fonts or any other font service.'] },
        { h: '8. Your rights', p: ['You have the right of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18), data portability (Art. 20) and objection (Art. 21 GDPR). You can withdraw consent at any time with effect for the future. Just write to info@moodiac.com.', 'You can also lodge a complaint with a data protection authority, for example the Bavarian Data Protection Authority (BayLDA), Promenade 18, 91522 Ansbach, Germany.'] },
        { h: '9. Obligation to provide data', p: ['You don’t have to give us any data, but without a name and email address we can’t answer an enquiry. No automated decision-making takes place.'] },
        { h: '10. Changes', p: ['We will update this policy as soon as new features such as booking or online payment are added.'] },
      ],
    },
    terms: {
      title: 'Terms and conditions',
      lead: 'For all orders placed with Antonios Fourkiotis · moodiac (“moodiac”).',
      sections: [
        { h: '§ 1 Scope', p: ['These terms apply to all contracts for design, web, content and marketing services between moodiac and its clients, both consumers and businesses. Deviating terms only apply if moodiac agrees to them in writing.'] },
        { h: '§ 2 Offer and contract', p: ['Prices on the website are starting prices, not a binding offer. A contract is concluded when moodiac confirms an individual offer or brief in writing (email is enough) or an online booking is completed.'] },
        { h: '§ 3 Scope of work and cooperation', p: ['The scope follows from the offer and brief. The client supplies the required content (texts, images, logos, access) in time and ensures they hold the rights to it. Delays caused by missing input extend agreed deadlines accordingly.'] },
        { h: '§ 4 Revisions and changes', p: ['The revision rounds named in the offer are included. Further changes or additions are charged separately after prior agreement.'] },
        { h: '§ 5 Prices and payment', p: ['No VAT is charged under § 19 UStG; all prices are final prices. Unless agreed otherwise, 50% is due on order and 50% on completion. Monthly services are billed in advance. Invoices are payable within 14 days without deduction. The free brand audit is non-binding.'] },
        { h: '§ 6 Acceptance', p: ['The client reviews the work within 14 days of handover. If no material defects are reported in that time, or the work is used productively, it is deemed accepted.'] },
        { h: '§ 7 Rights of use', p: ['After full payment, the client receives rights of use for the agreed purpose: exclusive for logos and brand marks, otherwise non-exclusive and unlimited in time and territory. Drafts and unselected concepts remain with moodiac. Third-party material (fonts, stock, software) is subject to its own licences. moodiac may show the work as a reference unless agreed otherwise.'] },
        { h: '§ 8 Ongoing services', p: ['Monthly services (e.g. care, social media, ads management) run for one month at a time and renew automatically. They can be cancelled with 14 days’ notice to the end of a month, unless agreed otherwise.'] },
        { h: '§ 9 Liability', p: ['moodiac is liable without limitation for intent, gross negligence, injury to life, body or health and under the Product Liability Act. For simple negligence, moodiac is only liable for breach of essential contractual obligations, limited to foreseeable damage typical for the contract. Specific rankings, reach or sales are not owed.'] },
        { h: '§ 10 Right of withdrawal for consumers', p: ['Consumers have the right to withdraw from this contract within fourteen days without giving any reason. The withdrawal period is fourteen days from the day the contract is concluded. To exercise it, inform us (Antonios Fourkiotis · moodiac, Martin-Festl-Ring 7, 85609 Aschheim, Germany, info@moodiac.com) by a clear statement (e.g. email). Sending it in time is enough.', 'Effects of withdrawal: we refund all payments without undue delay and at the latest within fourteen days of receiving the withdrawal, using the same means of payment. If you asked for the service to begin during the withdrawal period, you pay a reasonable amount for the part provided until withdrawal.', 'The right of withdrawal expires once we have fully performed the service and you expressly agreed beforehand and confirmed that you lose your right of withdrawal on full performance.', 'Model withdrawal form: “To Antonios Fourkiotis · moodiac, Martin-Festl-Ring 7, 85609 Aschheim, Germany, info@moodiac.com: I/We hereby withdraw from the contract concluded by me/us for the provision of the following service (…) — Ordered on (…) — Name, address — Date.”'] },
        { h: '§ 11 Final provisions', p: ['German law applies, excluding the UN Convention on Contracts for the International Sale of Goods. For consumers, this choice of law applies only insofar as it does not remove mandatory consumer protection of their country of residence. Place of jurisdiction for merchants and public-law entities is Munich. If any provision is invalid, the rest remain valid.'] },
      ],
    },
  },
  el: {
    imprint: {
      title: 'Στοιχεία παρόχου',
      lead: 'Πληροφορίες σύμφωνα με το § 5 DDG (γερμανικός νόμος για τις ψηφιακές υπηρεσίες).',
      sections: [
        { h: 'Πάροχος', p: ADDRESS_EL },
        { h: 'Επικοινωνία', list: [`Email: ${EMAIL}`, `Τηλέφωνο / WhatsApp: ${PHONE}`] },
        { h: 'Δραστηριότητα', p: ['Ελεύθερος επαγγελματίας (Freiberufler) σε design, ανάπτυξη ιστοσελίδων, περιεχόμενο και marketing.'] },
        { h: 'ΦΠΑ', p: ['Μικρή επιχείρηση σύμφωνα με το § 19 UStG. Δεν χρεώνεται και δεν αναγράφεται ΦΠΑ.'] },
        { h: 'Υπεύθυνος περιεχομένου (§ 18 παρ. 2 MStV)', p: ['Antonios Fourkiotis, διεύθυνση όπως παραπάνω.'] },
        { h: 'Επίλυση καταναλωτικών διαφορών', p: ['Δεν είμαστε πρόθυμοι ούτε υποχρεωμένοι να συμμετέχουμε σε διαδικασίες επίλυσης διαφορών ενώπιον φορέα εναλλακτικής επίλυσης καταναλωτικών διαφορών.'] },
        { h: 'Εξωτερικοί σύνδεσμοι', p: ['Η ιστοσελίδα περιέχει συνδέσμους προς εξωτερικές σελίδες. Για το περιεχόμενό τους ευθύνονται αποκλειστικά οι διαχειριστές τους. Αφαιρούμε άμεσα τέτοιους συνδέσμους μόλις μάθουμε για κάποια παραβίαση.'] },
        { h: 'Πνευματικά δικαιώματα', p: ['Κείμενα, σχεδιασμός, εικόνες και έργα αυτής της ιστοσελίδας προστατεύονται από πνευματικά δικαιώματα. Κάθε χρήση πέρα από τα όρια του νόμου απαιτεί τη γραπτή μας συγκατάθεση.'] },
      ],
    },
    privacy: {
      title: 'Πολιτική απορρήτου',
      lead: 'Επεξεργαζόμαστε μόνο τα δεδομένα που χρειάζονται για τη λειτουργία της ιστοσελίδας και την απάντηση στο αίτημά σου. Χωρίς διαφημιστικά cookies, χωρίς παρακολούθηση μεταξύ ιστοσελίδων, χωρίς πώληση δεδομένων.',
      sections: [
        { h: '1. Υπεύθυνος επεξεργασίας', p: [...ADDRESS_EL, `Email: ${EMAIL}`] },
        { h: '2. Φιλοξενία και αρχεία καταγραφής', p: ['Η ιστοσελίδα, η βάση δεδομένων και η υποδομή της παρέχονται από τη Runable (runable.com). Κατά την επίσκεψη επεξεργάζονται τεχνικά απαραίτητα δεδομένα: διεύθυνση IP, ημερομηνία και ώρα, σελίδα, browser, λειτουργικό σύστημα και referrer. Αυτό εξυπηρετεί την παράδοση και την ασφάλεια της σελίδας (άρθρο 6 παρ. 1 στ. στ ΓΚΠΔ). Υπάρχει σύμβαση επεξεργασίας δεδομένων (άρθρο 28 ΓΚΠΔ). Όπου δεδομένα επεξεργάζονται εκτός ΕΕ/ΕΟΧ, αυτό γίνεται με κατάλληλες εγγυήσεις (άρθρα 44 επ. ΓΚΠΔ, π.χ. τυποποιημένες συμβατικές ρήτρες της ΕΕ).'] },
        { h: '3. Στατιστικά χωρίς cookies', p: ['Χρησιμοποιούμε τα φιλικά προς το απόρρητο στατιστικά επισκεπτών της πλατφόρμας (Runable Analytics / OneDollarStats). Δεν τοποθετούν cookies και δεν δημιουργούν προφίλ χρηστών. Καταγράφουν συγκεντρωτικά στοιχεία όπως σελίδες, referrer, τύπο συσκευής και χώρα. Νομική βάση: το έννομο συμφέρον μας να βελτιώνουμε την ιστοσελίδα (άρθρο 6 παρ. 1 στ. στ ΓΚΠΔ).'] },
        { h: '4. Ρυθμίσεις στη συσκευή σου', p: ['Θέμα χρωμάτων, γλώσσα και νόμισμα αποθηκεύονται στον τοπικό χώρο αποθήκευσης του browser σου και δεν αποστέλλονται σε εμάς. Αυτό είναι απολύτως απαραίτητο για τη λειτουργία που ζητάς (§ 25 παρ. 2 αρ. 2 TDDDG). Μπορείς να τα διαγράψεις όποτε θέλεις από τον browser σου.'] },
        { h: '5. Φόρμα επικοινωνίας και email', p: ['Όταν επικοινωνείς μαζί μας, επεξεργαζόμαστε όνομα, email, προαιρετικά επιχείρηση, μήνυμα και επιλεγμένες υπηρεσίες για να απαντήσουμε και να ετοιμάσουμε προσφορά (άρθρο 6 παρ. 1 στ. β και στ. α ΓΚΠΔ). Το αίτημα αποθηκεύεται στη βάση δεδομένων του έργου. Ειδοποίηση αποστέλλεται στο info@moodiac.com μέσω της υπηρεσίας email Resend (Resend, Inc., ΗΠΑ· πιστοποιημένη στο EU-U.S. Data Privacy Framework). Για προστασία από κατάχρηση αποθηκεύουμε επίσης μια ψευδωνυμοποιημένη τιμή ελέγχου (hash) του email σου.', 'Διαγράφουμε τα αιτήματα μόλις ολοκληρωθούν, το αργότερο 12 μήνες μετά την τελευταία επικοινωνία, εκτός αν ισχύουν νόμιμες υποχρεώσεις διατήρησης (π.χ. 6 ή 8 έτη για επαγγελματική αλληλογραφία και τιμολόγια κατά το γερμανικό δίκαιο). Μπορείς να ανακαλέσεις τη συγκατάθεσή σου ανά πάσα στιγμή με email.'] },
        { h: '6. Σύνδεσμοι σε social media', p: ['Το Instagram και το Facebook είναι απλώς σύνδεσμοι, όχι ενσωματωμένα. Μόνο όταν πατήσεις έναν σύνδεσμο μεταφέρεσαι στον πάροχο (Meta Platforms Ireland Ltd.), του οποίου η πολιτική απορρήτου ισχύει τότε.'] },
        { h: '7. Γραμματοσειρές', p: ['Όλες οι γραμματοσειρές φορτώνονται από τον δικό μας server. Δεν υπάρχει σύνδεση με Google Fonts ή άλλη υπηρεσία.'] },
        { h: '8. Τα δικαιώματά σου', p: ['Έχεις δικαίωμα πρόσβασης (άρθρο 15), διόρθωσης (16), διαγραφής (17), περιορισμού (18), φορητότητας (20) και εναντίωσης (άρθρο 21 ΓΚΠΔ). Μπορείς να ανακαλέσεις τη συγκατάθεσή σου ανά πάσα στιγμή για το μέλλον. Γράψε μας στο info@moodiac.com.', 'Μπορείς επίσης να υποβάλεις καταγγελία σε εποπτική αρχή, π.χ. στη Βαυαρική Αρχή Προστασίας Δεδομένων (BayLDA), Promenade 18, 91522 Ansbach, Γερμανία, ή στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα (Ελλάδα).'] },
        { h: '9. Υποχρέωση παροχής δεδομένων', p: ['Δεν είσαι υποχρεωμένος να μας δώσεις δεδομένα, αλλά χωρίς όνομα και email δεν μπορούμε να απαντήσουμε. Δεν γίνεται αυτοματοποιημένη λήψη αποφάσεων.'] },
        { h: '10. Αλλαγές', p: ['Θα ενημερώσουμε αυτή την πολιτική μόλις προστεθούν νέες λειτουργίες, όπως κράτηση ραντεβού ή online πληρωμή.'] },
      ],
    },
    terms: {
      title: 'Όροι συνεργασίας',
      lead: 'Για όλες τις αναθέσεις προς Antonios Fourkiotis · moodiac («moodiac»).',
      sections: [
        { h: '§ 1 Πεδίο εφαρμογής', p: ['Οι όροι ισχύουν για όλες τις συμβάσεις υπηρεσιών design, web, περιεχομένου και marketing μεταξύ moodiac και πελατών, καταναλωτών και επιχειρήσεων. Διαφορετικοί όροι ισχύουν μόνο με γραπτή αποδοχή της moodiac.'] },
        { h: '§ 2 Προσφορά και σύναψη σύμβασης', p: ['Οι τιμές της ιστοσελίδας είναι τιμές εκκίνησης, όχι δεσμευτική προσφορά. Η σύμβαση συνάπτεται όταν η moodiac επιβεβαιώσει γραπτώς (αρκεί email) μια προσφορά ή ένα briefing ή όταν ολοκληρωθεί μια online κράτηση.'] },
        { h: '§ 3 Εύρος εργασιών και συνεργασία', p: ['Το εύρος προκύπτει από την προσφορά και το briefing. Ο πελάτης παρέχει έγκαιρα το απαραίτητο υλικό (κείμενα, εικόνες, λογότυπα, πρόσβαση) και διασφαλίζει ότι έχει τα δικαιώματα. Καθυστερήσεις λόγω ελλιπούς υλικού παρατείνουν ανάλογα τις προθεσμίες.'] },
        { h: '§ 4 Διορθώσεις και αλλαγές', p: ['Περιλαμβάνονται οι γύροι διορθώσεων της προσφοράς. Επιπλέον αλλαγές ή επεκτάσεις χρεώνονται χωριστά μετά από συνεννόηση.'] },
        { h: '§ 5 Τιμές και πληρωμή', p: ['Δεν χρεώνεται ΦΠΑ σύμφωνα με το § 19 UStG· όλες οι τιμές είναι τελικές. Εκτός αν συμφωνηθεί διαφορετικά, 50% καταβάλλεται με την ανάθεση και 50% με την ολοκλήρωση. Οι μηνιαίες υπηρεσίες χρεώνονται προκαταβολικά. Τα τιμολόγια εξοφλούνται εντός 14 ημερών. Το δωρεάν brand audit δεν δεσμεύει.'] },
        { h: '§ 6 Παραλαβή', p: ['Ο πελάτης ελέγχει την εργασία εντός 14 ημερών από την παράδοση. Αν δεν αναφέρει ουσιώδη ελαττώματα ή αν τη χρησιμοποιεί παραγωγικά, θεωρείται ότι την παρέλαβε.'] },
        { h: '§ 7 Δικαιώματα χρήσης', p: ['Μετά την πλήρη εξόφληση ο πελάτης αποκτά δικαιώματα χρήσης για τον συμφωνημένο σκοπό: αποκλειστικά για λογότυπα και σήματα, κατά τα λοιπά μη αποκλειστικά, χωρίς χρονικό ή τοπικό περιορισμό. Προσχέδια και concepts που δεν επιλέχθηκαν παραμένουν στη moodiac. Για υλικό τρίτων (γραμματοσειρές, stock, λογισμικό) ισχύουν οι άδειές τους. Η moodiac μπορεί να δείχνει την εργασία ως δείγμα, εκτός αν συμφωνηθεί διαφορετικά.'] },
        { h: '§ 8 Συνεχείς υπηρεσίες', p: ['Οι μηνιαίες υπηρεσίες (π.χ. συντήρηση, social media, διαχείριση διαφημίσεων) διαρκούν έναν μήνα και ανανεώνονται αυτόματα. Καταγγέλλονται με προειδοποίηση 14 ημερών πριν το τέλος του μήνα, εκτός αν συμφωνηθεί διαφορετικά.'] },
        { h: '§ 9 Ευθύνη', p: ['Η moodiac ευθύνεται απεριόριστα για δόλο, βαριά αμέλεια, βλάβη ζωής, σώματος ή υγείας και κατά τον νόμο περί ευθύνης προϊόντων. Για ελαφριά αμέλεια ευθύνεται μόνο για παράβαση ουσιωδών συμβατικών υποχρεώσεων, έως τη προβλέψιμη, τυπική για τη σύμβαση ζημία. Συγκεκριμένες κατατάξεις, απήχηση ή πωλήσεις δεν οφείλονται.'] },
        { h: '§ 10 Δικαίωμα υπαναχώρησης για καταναλωτές', p: ['Οι καταναλωτές έχουν δικαίωμα υπαναχώρησης από τη σύμβαση εντός δεκατεσσάρων ημερών χωρίς αιτιολογία. Η προθεσμία είναι δεκατέσσερις ημέρες από τη σύναψη της σύμβασης. Για να το ασκήσεις, ενημέρωσέ μας (Antonios Fourkiotis · moodiac, Martin-Festl-Ring 7, 85609 Aschheim, Γερμανία, info@moodiac.com) με σαφή δήλωση (π.χ. email). Αρκεί η έγκαιρη αποστολή.', 'Συνέπειες: επιστρέφουμε όλες τις πληρωμές αμελλητί, το αργότερο εντός δεκατεσσάρων ημερών από τη λήψη της υπαναχώρησης, με τον ίδιο τρόπο πληρωμής. Αν ζήτησες να ξεκινήσει η υπηρεσία μέσα στην προθεσμία, καταβάλλεις εύλογο ποσό για το μέρος που παρασχέθηκε έως την υπαναχώρηση.', 'Το δικαίωμα λήγει όταν η υπηρεσία έχει παρασχεθεί πλήρως και είχες προηγουμένως συμφωνήσει ρητά και επιβεβαιώσει ότι χάνεις το δικαίωμα υπαναχώρησης με την πλήρη εκτέλεση.', 'Υπόδειγμα υπαναχώρησης: «Προς Antonios Fourkiotis · moodiac, Martin-Festl-Ring 7, 85609 Aschheim, Γερμανία, info@moodiac.com: Με το παρόν υπαναχωρώ/υπαναχωρούμε από τη σύμβαση για την παροχή της εξής υπηρεσίας (…) — Παραγγέλθηκε στις (…) — Όνομα, διεύθυνση — Ημερομηνία.»'] },
        { h: '§ 11 Τελικές διατάξεις', p: ['Εφαρμόζεται το γερμανικό δίκαιο, με εξαίρεση τη Σύμβαση του ΟΗΕ για τις διεθνείς πωλήσεις. Για καταναλωτές η επιλογή αυτή ισχύει μόνο εφόσον δεν στερεί την υποχρεωτική προστασία της χώρας κατοικίας τους. Δωσιδικία για εμπόρους και νομικά πρόσωπα δημοσίου δικαίου είναι το Μόναχο. Αν κάποια διάταξη είναι άκυρη, οι υπόλοιπες παραμένουν σε ισχύ.'] },
      ],
    },
  },
};
