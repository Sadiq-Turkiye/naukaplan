# Contact page launch checklist

The page is intentionally exported as a static site. Form delivery is enabled by setting
`NEXT_PUBLIC_CONTACT_ENDPOINT` to an approved HTTPS endpoint before running `npm run build`.
Without that setting, the form keeps the visitor's data and displays the designed failure fallback;
it never reports a false success.

## Verify before publishing

- Legal name: `Naukaplan Geliştirme Hizmetleri Ltd. Şti.`
- Email: `info@naukaplan.com`
- Telephone: `+90 212 497 09 82`
- Address: `Karaduman Sk. No:1 D:1, Arnavutköy, İstanbul, Türkiye`
- Map query and coordinates: `41.1853° N, 28.7407° E`
- Main navigation destinations and the canonical production domain
- `/privacy/` and `/cookies/` policy destinations
- Hero, process, reassurance, and positioning statements
- Final form recipient and approved retention period

## Submission service contract

The configured endpoint receives JSON over HTTPS. It must return a 2xx response only after the
enquiry has been accepted for delivery. The service must implement:

- server-side schema validation, normalisation, and sanitisation;
- origin allow-listing and CSRF protection appropriate to its hosting model;
- rate limiting and accessible spam controls using the `website` honeypot field;
- secure email or CRM delivery without logging free-text project content;
- encryption in transit, least-privilege credentials, and approved data retention/deletion;
- URL validation for `documentLink`; the page intentionally does not offer file uploads;
- generic non-2xx errors without stack traces or infrastructure details.

Never place delivery credentials in `NEXT_PUBLIC_CONTACT_ENDPOINT` or any client-side variable.

## Analytics events

The page pushes privacy-safe event names to `window.dataLayer` when one is present. It never sends
field values from free-text or contact fields. Events include CTA, email, telephone, directions,
form start, step completion, capability selection, validation, document-link interaction, and
submission success/failure.
