import { useState } from 'react';
import { submitInquiry } from '../utils/api';

export type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

export function useFormSubmission(endpoint: string) {
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const submit = async (payload: Record<string, string>) => {
    setStatus('submitting');
    setErrorMessage('');
    try {
      await submitInquiry(endpoint, payload);
      setStatus('success');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  const reset = () => {
    setStatus('idle');
    setErrorMessage('');
  };

  return { status, errorMessage, submit, reset };
}