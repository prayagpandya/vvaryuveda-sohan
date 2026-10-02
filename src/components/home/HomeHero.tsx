import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Logo } from '../Logo';
import { ButtonLink } from '../ui/ButtonLink';
import { images } from '../../data/images';
import { siteConfig } from '../../data/siteConfig';

export function HomeHero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
  reduce ?
  {} :
  { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3, delay, ease: [0.23, 1, 0.32, 1] } };

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(166,198,235,0.25),_transparent_28%),linear-gradient(135deg,_#f5f7fa_0%,_#f0f5ff_34%,_#f8f4ee_100%)] pt-[104px] lg:pt-[112px]" aria-labelledby="hero-heading">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_center,_rgba(15,59,95,0.12),_transparent_60%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-site gap-10 px-5 pb-14 md:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pb-20">
        <div className="flex flex-col justify-center lg:col-span-6 lg:py-10">
          <motion.h1
            {...fade(0.05)}
            id="hero-heading"
            className="mt-10 font-serif text-[3rem] leading-[0.98] sm:text-7xl xl:text-[6.25rem] font-medium tracking-[-0.02em] text-forest">
            
            Ancient Wisdom.
            <br />
            <em className="font-normal text-gold-deep">Modern Wellness.</em>
          </motion.h1>

          <motion.p {...fade(0.1)} className="mt-8 max-w-xl text-[17px] leading-relaxed text-charcoal/80">
            Rooted in traditional Ayurvedic wisdom and developed for contemporary lifestyles, Vrukshya Vaidya Ayurveda brings together Ayurvedic
            formulations, botanical ingredients and nutraceutical wellness solutions.
          </motion.p>

          <motion.div {...fade(0.14)} className="mt-8 border-l-2 border-gold pl-5">
            <p className="text-[12px] uppercase tracking-[0.18em] text-charcoal/60">Our philosophy is simple</p>
            <p className="mt-1.5 font-serif text-2xl md:text-[1.7rem] italic text-forest">Respect tradition. Understand science. Formulate responsibly.</p>
          </motion.div>

          <motion.div {...fade(0.18)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/products" arrow>
              Explore Products
            </ButtonLink>
            <ButtonLink to="/about" variant="outline">
              Discover Our Story
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          className="relative lg:col-span-6"
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}>
          
          <div className="relative h-[460px] overflow-hidden rounded-[28px] border border-white/70 bg-white/40 shadow-[0_30px_70px_-35px_rgba(15,59,95,0.7)] sm:h-[560px] lg:h-full lg:min-h-[680px]">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0a2540]/35 via-transparent to-[#dbeafc]/40" aria-hidden="true" />
            <img
              src={images.hero}
              alt="Ashwagandha roots, fresh turmeric, dried haritaki fruits and an amber apothecary jar on travertine stone"
              className="absolute inset-0 h-full w-full object-cover object-[45%_center]" />
          </div>
          <figure className="premium-panel absolute -bottom-6 left-5 right-5 p-5 sm:left-auto sm:right-8 sm:max-w-xs rounded-[22px]">
            <figcaption>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">At the source</p>
              <p className="mt-2 font-serif text-lg leading-snug text-forest">
                Raw roots, rhizomes and fruits — where every thoughtful formulation begins.
              </p>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>);

}