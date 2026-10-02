export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isValidMobile(value: string): boolean {
  const compact = value.replace(/[\s\-()]/g, '');
  return /^\+?\d{10,15}$/.test(compact);
}

export function isBlank(value: string): boolean {
  return value.trim().length === 0;
}