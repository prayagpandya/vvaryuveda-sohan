import React, { useState } from 'react';
import { AlertCircleIcon, Loader2Icon } from 'lucide-react';
import { Field } from './Field';
import { FormSuccess } from './FormSuccess';
import { ButtonLink } from '../ui/ButtonLink';
import { useFormSubmission } from '../../hooks/useFormSubmission';
import { siteConfig } from '../../data/siteConfig';
import { productFormats } from '../../data/categories';
import { isBlank, isValidEmail, isValidMobile } from '../../utils/validation';

type FormKey =
'name' |
'company' |
'mobile' |
'email' |
'category' |
'format' |
'quantity' |
'market' |
'formula' |
'packaging' |
'message';

type FormValues = Record<FormKey, string>;

const initialValues: FormValues = {
  name: '',
  company: '',
  mobile: '',
  email: '',
  category: '',
  format: '',
  quantity: '',
  market: '',
  formula: '',
  packaging: '',
  message: ''
};

const categoryOptions = ['Ayurvedic', 'Nutraceutical', 'Herbal', 'Functional Nutrition', 'Wellness', 'Personal Care'];
const marketOptions = ['India — domestic market', 'International / export', 'Both domestic and international', 'Not decided yet'];

function validate(values: FormValues): Partial<Record<FormKey, string>> {
  const errors: Partial<Record<FormKey, string>> = {};
  if (isBlank(values.name)) errors.name = 'Please enter your name.';
  if (isBlank(values.company)) errors.company = 'Please enter your company name.';
  if (isBlank(values.mobile)) errors.mobile = 'Please enter your mobile number.';else
  if (!isValidMobile(values.mobile)) errors.mobile = 'Please enter a valid mobile number (10–15 digits).';
  if (isBlank(values.email)) errors.email = 'Please enter your email address.';else
  if (!isValidEmail(values.email)) errors.email = 'Please enter a valid email address.';
  if (isBlank(values.category)) errors.category = 'Please choose a product category.';
  if (isBlank(values.formula)) errors.formula = 'Please tell us if you have an existing formula.';
  return errors;
}

export function PrivateLabelForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<FormKey, string>>>({});
  const { status, errorMessage, submit, reset } = useFormSubmission(siteConfig.api.manufacturingInquiry);

  const set = (key: FormKey) => (v: string) => {
    setValues((prev) => ({ ...prev, [key]: v }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      document.getElementById(`pl-${firstError}`)?.focus();
      return;
    }
    await submit(values);
  };

  if (status === 'success') {
    return (
      <FormSuccess
        title="Thank you — your request has been received."
        message="Our team will review your product requirements and get in touch to discuss next steps for your manufacturing consultation."
        onReset={() => {
          setValues(initialValues);
          reset();
        }} />);


  }

  const submitting = status === 'submitting';

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Private label manufacturing enquiry" className="grid gap-5 md:grid-cols-2">
      <Field id="pl-name" label="Name" required value={values.name} onChange={set('name')} error={errors.name} autoComplete="name" />
      <Field id="pl-company" label="Company Name" required value={values.company} onChange={set('company')} error={errors.company} autoComplete="organization" />
      <Field id="pl-mobile" label="Mobile" required type="tel" inputMode="tel" value={values.mobile} onChange={set('mobile')} error={errors.mobile} autoComplete="tel" placeholder="+91" />
      <Field id="pl-email" label="Email" required type="email" inputMode="email" value={values.email} onChange={set('email')} error={errors.email} autoComplete="email" />
      <Field id="pl-category" as="select" label="Product Category" required options={categoryOptions} value={values.category} onChange={set('category')} error={errors.category} placeholder="Select a category" />
      <Field id="pl-format" as="select" label="Preferred Format" options={[...productFormats, 'Not sure yet']} value={values.format} onChange={set('format')} placeholder="Select a format" />
      <Field id="pl-quantity" label="Estimated Quantity" value={values.quantity} onChange={set('quantity')} placeholder="e.g. units per batch" />
      <Field id="pl-market" as="select" label="Target Market" options={marketOptions} value={values.market} onChange={set('market')} placeholder="Select a market" />
      <Field
        id="pl-formula"
        as="radio"
        label="Existing Formula / New Formula"
        required
        options={['Existing Formula', 'New Formula']}
        value={values.formula}
        onChange={set('formula')}
        error={errors.formula} />
      
      <Field id="pl-packaging" label="Packaging Requirement" value={values.packaging} onChange={set('packaging')} placeholder="e.g. bottles, jars, sachets" />
      <Field id="pl-message" as="textarea" label="Message" value={values.message} onChange={set('message')} placeholder="Tell us about your product idea" className="md:col-span-2" />

      {status === 'error' &&
      <div role="alert" className="md:col-span-2 flex items-start gap-3 rounded-md border border-red-800/30 bg-red-50 p-4 text-[14px] text-red-900">
          <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      }

      <div className="md:col-span-2 flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between pt-2">
        <p className="text-[12px] text-charcoal/60 max-w-sm">
          Fields marked * are required. Your information is used only to respond to your enquiry.
        </p>
        <ButtonLink type="submit" disabled={submitting} className="w-full md:w-auto">
          {submitting ?
          <span className="inline-flex items-center gap-2">
              <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </span> :

          'Request Manufacturing Consultation'
          }
        </ButtonLink>
      </div>
    </form>);

}