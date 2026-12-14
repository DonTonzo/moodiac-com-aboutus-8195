interface LeadNotification {
  requestId: string; name: string; email: string; company: string;
  message: string; services: string[]; details: string; source: string; language: string;
}

export async function notifyLead(lead: LeadNotification): Promise<string> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) return 'pending';
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(10000),
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'Idempotency-Key': `moodiac-${lead.requestId}` },
      body: JSON.stringify({
        from, to: ['info@moodiac.com'], reply_to: lead.email,
        subject: `Moodiac enquiry — ${lead.name.replace(/[\r\n]/g, ' ')}`,
        text: `New ${lead.source} enquiry (${lead.language})\nReference: ${lead.requestId}\n\nName: ${lead.name}\nEmail: ${lead.email}\nBusiness: ${lead.company || 'Not specified'}\nServices: ${lead.services.join(', ') || 'To discuss'}\n\n${lead.message}\n\n${lead.details}\n\nConsent to enquiry processing recorded. This is an enquiry, not an approved brief or binding quote.`,
      }),
    });
    // Accepted by provider is not proof of inbox delivery.
    return response.ok ? 'provider_accepted' : 'pending';
  } catch {
    return 'pending';
  }
}