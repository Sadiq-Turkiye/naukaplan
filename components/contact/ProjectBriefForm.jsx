'use client';

import Arrow from '@/components/Arrow';

import { cloneElement, isValidElement, useState } from 'react';
import { SITE } from '@/lib/site';
import { DISCIPLINES } from '@/lib/disciplines';
import { COUNTRIES } from '@/lib/countries';

/* Naukaplan's main markets sit above the divider; the rest follow A–Z. */
const PRIORITY_COUNTRIES = ['Türkiye', 'Germany', 'United Kingdom'];
const OTHER_COUNTRIES = COUNTRIES.filter((country) => !PRIORITY_COUNTRIES.includes(country));
import { track } from './TrackedLink';
import { sendEnquiry } from '@/lib/enquiry';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const initial = { fullName: '', email: '', company: '', country: '', subject: '', reason: '', category: '', description: '', consent: false, website: '' };
const shortestFirst = (a, b) => a.length - b.length || a.localeCompare(b);
const categories = [...DISCIPLINES.map((discipline) => discipline.nav), 'Multidisciplinary'].sort(shortestFirst);
const reasons = ['New project', 'Technical support', 'Tender', 'Partnership'].sort(shortestFirst);

function FieldIcon({ type }) {
  const paths = {
    fullName: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-4 3.1-6 7-6s6.2 2 7 6" /></>,
    email: <><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></>,
    company: <><path d="M5 21V4h10v17M15 9h4v12M8 8h2M8 12h2M8 16h2" /></>,
    country: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.3 3 14.7 0 18M12 3c-3 3.3-3 14.7 0 18" /></>,
    subject: <><path d="M4 5h16v14H4V5Z" /><path d="M8 9h8M8 13h6" /></>,
    reason: <><path d="M4 5h16v12H9l-5 4V5Z" /><path d="M8 10h8M8 13h5" /></>,
    category: <><path d="M3 7h7l2 2h9v11H3V7Z" /><path d="M3 7V5h7l2 2" /></>,
    description: <><path d="m5 19 3.5-.7L19 7.8 16.2 5 5.7 15.5 5 19Z" /><path d="m14.8 6.4 2.8 2.8M4 21h16" /></>,
  };

  return <span className="field-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{paths[type]}</svg></span>;
}

/* Pushes the required/invalid/described-by wiring onto whichever control is
   passed in, so assistive tech hears the same thing the red asterisk shows. */
function Field({ id, label, required, error, wide, children }) {
  const errorId = `${id}-error`;
  const a11y = isValidElement(children)
    ? (typeof children.type === 'string'
        ? { required: required || undefined, 'aria-invalid': error ? 'true' : undefined, 'aria-describedby': error ? errorId : undefined }
        : { required, invalid: Boolean(error), describedBy: error ? errorId : undefined })
    : {};
  const control = isValidElement(children) ? cloneElement(children, a11y) : children;
  return <div className={`field${wide ? ' field-wide' : ''}${error ? ' has-error' : ''}`}><label htmlFor={id}>{label}{required && <b> *</b>}</label><div className="field-control"><FieldIcon type={id} />{control}</div>{error && <small id={errorId} role="alert">{error}</small>}</div>;
}


export default function ProjectBriefForm() {
  const [values, setValues] = useState(initial); const [errors, setErrors] = useState({}); const [status, setStatus] = useState('idle');
  const update = (event) => { const { name, value, checked, type } = event.target; if (name === 'description') { event.currentTarget.style.height = 'auto'; event.currentTarget.style.height = `${event.currentTarget.scrollHeight}px`; } setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value })); setErrors((e) => { const next = { ...e }; delete next[name]; return next; }); };
  const validate = () => { const e = {}; if (!values.fullName.trim()) e.fullName = 'Please enter your name.'; if (!EMAIL.test(values.email.trim())) e.email = 'Please enter a valid email.'; if (!values.country) e.country = 'Please select a country.'; if (!values.subject.trim()) e.subject = 'Please enter a title.'; if (!values.reason) e.reason = 'Please choose a reason.'; if (!values.category) e.category = 'Please select a discipline.'; if (!values.description.trim()) e.description = 'Please tell us about your project.'; if (!values.consent) e.consent = 'Please confirm you agree to be contacted.'; return e; };
  const submit = async (event) => { event.preventDefault(); const next = validate(); if (Object.keys(next).length) { setErrors(next); track('form_validation_error', { fields: Object.keys(next) }); requestAnimationFrame(() => document.getElementById(Object.keys(next)[0])?.focus()); return; } setStatus('loading'); track('form_submission_attempt'); try { await sendEnquiry(values); track('form_submission_success'); setStatus('success'); } catch { track('form_submission_failure'); setStatus('failure'); } };

  if (status === 'success') {
    return (
      <div className="form-result" role="status">
        <span aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        <h2>Thanks — message sent.</h2>
        <p>We’ve routed your enquiry to the right discipline. Anything to add? Email <a href={SITE.emailHref}>{SITE.email}</a>.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="sec-label"><span className="sq" /> Send an enquiry</div>
      <h2 className="form-title">Start the conversation</h2>

      <form className="message-form" onSubmit={submit} noValidate>
        {status === 'failure' && <div className="form-alert" role="alert"><b>We could not send your enquiry.</b> Your details remain in the form. Try again or email <a href={SITE.emailHref}>{SITE.email}</a>.</div>}

        <div className="form-row">
          <Field id="fullName" label="Full name" required error={errors.fullName}><input id="fullName" name="fullName" autoComplete="name" placeholder="Name, Surname" value={values.fullName} onChange={update} /></Field>
          <Field id="email" label="Email" required error={errors.email}><input id="email" name="email" type="email" autoComplete="email" placeholder="example@hotmail.com" value={values.email} onChange={update} /></Field>
        </div>

        <div className="form-row">
          <Field id="company" label="Company" error={errors.company}><input id="company" name="company" autoComplete="organization" placeholder="Company name" value={values.company} onChange={update} /></Field>
          <Field id="country" label="Country" required error={errors.country}><select id="country" name="country" autoComplete="country-name" value={values.country} onChange={update}><option value="">Select your country</option>{PRIORITY_COUNTRIES.map((country) => <option key={country}>{country}</option>)}<option disabled>──────────</option>{OTHER_COUNTRIES.map((country) => <option key={country}>{country}</option>)}</select></Field>
        </div>

        <Field id="subject" label="Title" required error={errors.subject} wide>
          <input id="subject" name="subject" maxLength={120} placeholder="Title" value={values.subject} onChange={update} />
        </Field>

        <div className="form-row">
          <Field id="reason" label="Reason for contact" required error={errors.reason}><select id="reason" name="reason" value={values.reason} onChange={update}><option value="">Select a reason</option>{reasons.map((item) => <option key={item}>{item}</option>)}</select></Field>
          <Field id="category" label="Discipline" required error={errors.category}><select id="category" name="category" value={values.category} onChange={update}><option value="">Select an option</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></Field>
        </div>

        <Field id="description" label="Project description" required error={errors.description} wide>
          <textarea id="description" name="description" maxLength={1000} placeholder="Describe your project." value={values.description} onChange={update} />
        </Field>

        <label className={`form-consent${errors.consent ? ' has-error' : ''}`}>
          <input id="consent" name="consent" type="checkbox" checked={values.consent} onChange={update} aria-invalid={errors.consent ? 'true' : undefined} aria-describedby={errors.consent ? 'consent-error' : undefined} />
          <span>I agree that {SITE.name} may use these details to respond to my enquiry. They are emailed to <strong className="consent-email">{SITE.email}</strong> and not used for anything else.</span>
        </label>
        {errors.consent && <small className="consent-error" id="consent-error" role="alert">{errors.consent}</small>}

        <div className="honeypot" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update} /></div>

        <button className="btn submit-button" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending…' : 'Contact Us'} <span aria-hidden="true"><Arrow /></span></button>
      </form>
    </div>
  );
}
