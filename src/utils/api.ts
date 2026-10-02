import { siteConfig } from '../data/siteConfig';

/**
 * Sends a form payload to the given endpoint.
 * Endpoints live in data/siteConfig.ts → api — replace them there.
 */
export async function submitInquiry(endpoint: string, payload: Record<string, string>): Promise<void> {
  if (siteConfig.api.simulateSubmissions) {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    if ((payload.email ?? '').toLowerCase().includes('fail@')) {
      throw new Error('We could not send your request right now. Please try again in a moment.');
    }
    return;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString() })
  });

  if (!response.ok) {
    throw new Error(`We could not send your request (error ${response.status}). Please try again.`);
  }
}