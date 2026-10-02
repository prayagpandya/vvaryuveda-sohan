import React, { useState } from 'react';
import { AlertCircleIcon, Loader2Icon } from 'lucide-react';
import { Field } from './Field';
import { FormSuccess } from './FormSuccess';
import { ButtonLink } from '../ui/ButtonLink';
import { useFormSubmission } from '../../hooks/useFormSubmission';
import { siteConfig } from '../../data/siteConfig';
import { isBlank, isValidEmail, isValidMobile } from '../../utils/validation';

type FormKey = 'name' | 'email' | 'mobile' | 'topic' | 'message';
type FormValues = Record<FormKey, string>;

const initialValues: FormValues = { name: '', email: '', mobile: '', topic: '', message: '' };
const topics = ['Product information', 'Manufacturing / private label', 'B2B partnership', 'Ingredients & quality', 'Other'];

function validate(v: FormValues): Partial<Record<FormKey, string>> {
  const e: Partial<Record<FormKey, string>> = {};
  if (isBlank(v.name)) e.name = 'Please enter your name.';
  if (isBlank(v.email)) e.email = 'Please enter your email address.';else
  if (!isValidEmail(v.email)) e.email = 'Please enter a valid email address.';
  if (!isBlank(v.mobile) && !isValidMobile(v.mobile)) e.mobile = 'Please enter a valid mobile number (10–15 digits).';
  if (isBlank(v.topic)) e.topic = 'Please choose a topic.';
  if (isBlank(v.message)) e.message = 'Please enter a message.';
  return e;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<FormKey, string>>>({});
  const { status, errorMessage, submit, reset } = useFormSubmission(siteConfig.api.contact);

  const set = (key: FormKey) => (val: string) => {
    setValues((p) => ({ ...p, [key]: val }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`ct-${first}`)?.focus();
      return;
    }
    await submit(values);
  };

  if (status === 'success') {
    return (
      <FormSuccess
        title="Thank you for reaching out."
        message="Your message has been received. A member of our team will respond as soon as possible."
        onReset={() => {
          setValues(initialValues);
          reset();
        }}
        resetLabel="Send another message" />);


  }

  const submitting = status === 'submitting';

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form" className="grid gap-5 md:grid-cols-2">
      <Field id="ct-name" label="Name" required value={values.name} onChange={set('name')} error={errors.name} autoComplete="name" />
      <Field id="ct-email" label="Email" required type="email" inputMode="email" value={values.email} onChange={set('email')} error={errors.email} autoComplete="email" />
      <Field id="ct-mobile" label="Mobile" type="tel" inputMode="tel" value={values.mobile} onChange={set('mobile')} error={errors.mobile} autoComplete="tel" placeholder="Optional" />
      <Field id="ct-topic" as="select" label="Topic" required options={topics} value={values.topic} onChange={set('topic')} error={errors.topic} placeholder="Select a topic" />
      <Field id="ct-message" as="textarea" label="Message" required value={values.message} onChange={set('message')} error={errors.message} className="md:col-span-2" />

      {status === 'error' &&
      <div role="alert" className="md:col-span-2 flex items-start gap-3 rounded-md border border-red-800/30 bg-red-50 p-4 text-[14px] text-red-900">
          <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      }

      <div className="md:col-span-2 flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between pt-2">
        <p className="text-[12px] text-charcoal/60 max-w-sm">
          Please do not share medical details. For health concerns, consult a qualified healthcare professional.
        </p>
        <ButtonLink type="submit" disabled={submitting} className="w-full md:w-auto">
          {submitting ?
          <span className="inline-flex items-center gap-2">
              <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </span> :

          'Send Message'
          }
        </ButtonLink>
      </div>
    </form>);

}