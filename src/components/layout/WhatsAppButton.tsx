import React from 'react';
import { whatsappUrl } from '../../utils/contact';

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vrukshya Vaidya Ayurveda on WhatsApp"
      className="group fixed bottom-5 right-5 md:bottom-7 md:right-7 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1F7A4D] text-white shadow-[0_10px_30px_-8px_rgba(16,41,29,0.55)] transition-transform duration-200 ease-premium hover:scale-105 active:scale-95">
      
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.004 3C8.832 3 3 8.83 3 16c0 2.296.6 4.537 1.74 6.51L3 29l6.65-1.71A12.95 12.95 0 0 0 16.004 29C23.172 29 29 23.17 29 16S23.172 3 16.004 3Zm0 23.73c-2.02 0-4-.54-5.73-1.57l-.41-.24-3.95 1.02 1.05-3.85-.27-.4A10.68 10.68 0 0 1 5.27 16c0-5.92 4.81-10.73 10.73-10.73 5.92 0 10.73 4.81 10.73 10.73 0 5.92-4.81 10.73-10.73 10.73Zm5.88-8.03c-.32-.16-1.9-.94-2.2-1.05-.29-.11-.5-.16-.72.16-.21.32-.83 1.05-1.01 1.26-.19.21-.37.24-.69.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.3.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37Z" />
      </svg>
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-charcoal px-3 py-1.5 text-[12px] font-medium text-ivory opacity-0 transition-opacity duration-150 group-hover:opacity-100 md:block">
        Chat on WhatsApp
      </span>
    </a>);

}