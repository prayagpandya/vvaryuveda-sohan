import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckIcon } from 'lucide-react';

type FormSuccessProps = {
  title: string;
  message: string;
  onReset: () => void;
  resetLabel?: string;
};

export function FormSuccess({ title, message, onReset, resetLabel = 'Send another enquiry' }: FormSuccessProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      role="status"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
      className="flex flex-col items-start gap-5 rounded-md border border-forest/15 bg-white/60 p-8 md:p-10 focus:outline-none">
      
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
        <CheckIcon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="font-serif text-3xl text-forest">{title}</h3>
      <p className="max-w-lg text-charcoal/75 leading-relaxed">{message}</p>
      <button
        type="button"
        onClick={onReset}
        className="text-[12px] font-semibold uppercase tracking-[0.16em] text-forest underline underline-offset-4 decoration-gold hover:text-gold-deep min-h-[44px]">
        
        {resetLabel}
      </button>
    </motion.div>);

}