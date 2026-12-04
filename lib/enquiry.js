import { SITE } from './site.js';

/** Turns a submitted enquiry into an email addressed to SITE.email.
 *
 *  The site is a static export, so there is no server of ours to send mail.
 *  Delivery goes through whichever provider is configured at build time —
 *  each one takes a POST from the browser and forwards it as email:
 *
 *    NEXT_PUBLIC_WEB3FORMS_KEY   web3forms.com access key   (recommended)
 *    NEXT_PUBLIC_FORMSPREE_ID    formspree.io form id
 *    NEXT_PUBLIC_CONTACT_ENDPOINT  any endpoint of your own that accepts JSON
 *
 *  The first one set wins. None of these is a secret in the dangerous sense —
 *  they only permit sending TO your inbox — but never put an SMTP password or
 *  a Resend/SendGrid API key in a NEXT_PUBLIC_ variable: those are readable by
 *  anyone who opens the page source and would let a stranger send mail as you.
 */

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const CUSTOM_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

/* With none of the above set, submissions fall back to FormSubmit, which needs
   no account and no key: it posts straight to SITE.email. The first ever
   submission triggers a one-off confirmation email to that inbox; once someone
   clicks Activate in it, every later enquiry is delivered. */
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${SITE.email}`;

export const DELIVERY_CONFIGURED = true;

const line = (label, value) => `${(label + ':').padEnd(14)}${value || '—'}`;

/** Readable plain-text body, so the email carries every field no matter how
 *  the provider chooses to render its own field list. */
export function buildEmailBody(values, meta) {
  return [
    `New enquiry from the ${SITE.name} website`,
    '',
    line('Name', values.fullName),
    line('Email', values.email),
    line('Company', values.company),
    line('Country', values.country),
    line('Subject', values.subject),
    line('Reason', values.reason),
    line('Discipline', values.category),
    '',
    'Project description',
    '-------------------',
    values.description?.trim() || '(none given)',
    '',
    '-------------------',
    line('Consent', values.consent ? 'Yes — agreed to be contacted about this enquiry' : 'NOT GIVEN'),
    line('Submitted', meta.submittedAt),
    line('Page', meta.pageUrl),
    '',
    `Reply directly to this email to reach ${values.fullName || 'the sender'}.`,
  ].join('\n');
}

/** Builds the request for whichever provider is configured. */
export function buildRequest(values, meta) {
  const subject = `New enquiry — ${values.subject?.trim() || values.category || 'General'} — ${values.fullName || 'Website'}`;
  const body = buildEmailBody(values, meta);

  if (WEB3FORMS_KEY) {
    return {
      url: 'https://api.web3forms.com/submit',
      payload: {
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: `${SITE.name} website`,
        to: SITE.email,
        replyto: values.email,
        // Named fields appear in the provider's own table…
        name: values.fullName,
        email: values.email,
        company: values.company,
        country: values.country,
        enquiry_subject: values.subject,
        reason: values.reason,
        discipline: values.category,
        description: values.description,
        consent: values.consent ? 'yes' : 'no',
        submitted_at: meta.submittedAt,
        page: meta.pageUrl,
        // …and the formatted body guarantees nothing is lost.
        message: body,
        botcheck: values.website || '',
      },
    };
  }

  if (FORMSPREE_ID) {
    return {
      url: `https://formspree.io/f/${FORMSPREE_ID}`,
      payload: {
        _subject: subject,
        _replyto: values.email,
        name: values.fullName,
        email: values.email,
        company: values.company,
        country: values.country,
        subject: values.subject,
        reason: values.reason,
        discipline: values.category,
        description: values.description,
        consent: values.consent ? 'yes' : 'no',
        submitted_at: meta.submittedAt,
        page: meta.pageUrl,
        message: body,
        _gotcha: values.website || '',
      },
    };
  }

  if (CUSTOM_ENDPOINT) {
    return {
      url: CUSTOM_ENDPOINT,
      payload: { to: SITE.email, subject, body, ...values, ...meta },
    };
  }

  return {
    url: FORMSUBMIT_URL,
    payload: {
      _subject: subject,
      _replyto: values.email,
      _template: 'table',
      _captcha: 'false',
      Name: values.fullName,
      Email: values.email,
      Company: values.company || '—',
      Country: values.country,
      Subject: values.subject,
      Reason: values.reason,
      Discipline: values.category,
      'Project description': values.description,
      Consent: values.consent ? 'Yes' : 'No',
      Submitted: meta.submittedAt,
      Page: meta.pageUrl,
      Summary: body,
    },
  };
}

/** Posts the enquiry. Resolves true only when the provider accepted it. */
export async function sendEnquiry(values) {
  if (!DELIVERY_CONFIGURED) return false;

  const meta = {
    submittedAt: new Date().toLocaleString('en-GB', { timeZone: 'Europe/Istanbul', dateStyle: 'full', timeStyle: 'short' }),
    pageUrl: typeof window === 'undefined' ? '' : window.location.href,
  };
  const { url, payload } = buildRequest(values, meta);

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`Enquiry endpoint returned ${response.status}`);

  // All three providers answer 200 with a success flag; a false flag means the
  // message was rejected, so do not report it as sent.
  const result = await response.json().catch(() => ({}));
  if (result.success === false || result.success === 'false' || (result.errors && result.errors.length)) {
    throw new Error(result.message || 'Enquiry endpoint rejected the submission');
  }

  // FormSubmit answers the very first submission for a new address with a 200
  // and an activation notice: the enquiry itself is NOT delivered until someone
  // clicks Activate in the inbox. Treat that as a failure so the sender sees the
  // email fallback instead of a “sent” screen for a message nobody received.
  if (typeof result.message === 'string' && /confirm|activat/i.test(result.message)) {
    throw new Error(result.message);
  }
  return true;
}
