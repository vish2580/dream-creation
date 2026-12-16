'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, ArrowRight, ShieldCheck, MapPin, Layers, ChevronRight } from 'lucide-react';

export interface ParallaxLayerImages {
  background?: string;
  midground?: string;
  foreground?: string;
}

export interface ParallaxComponentProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  images?: ParallaxLayerImages;
  onOpenConsultation?: () => void;
  onNavigate?: (path: string) => void;
}

const DEFAULT_IMAGES: Required<ParallaxLayerImages> = {
  background: '/images/dc-photos/ifs07774.jpg',
  midground: '/images/dc-photos/ifs07006.jpg',
  foreground: '/images/dc-photos/ifs07471.jpg',
};

export function ParallaxComponent({
  title = 'DREAM CREATIONS',
  subtitle = 'Turning Your Dreams Into Reality',
  badge = 'Premier Event & Wedding Production • Siliguri & North Bengal',
  images,
  onOpenConsultation,
  onNavigate,
}: ParallaxComponentProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  const layerImages: Required<ParallaxLayerImages> = {
    background: images?.background ?? DEFAULT_IMAGES.background,
    midground: images?.midground ?? DEFAULT_IMAGES.midground,
    foreground: images?.foreground ?? DEFAULT_IMAGES.foreground,
  };

  useEffect(() => {
    const root = parallaxRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    // Scope animations to this component so unmount never kills sibling ScrollTriggers
    const ctx = gsap.context(() => {
      const triggerElement = root.querySelector<HTMLElement>('[data-parallax-layers]');
      if (!triggerElement) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      const layers = [
        { layer: '1', yPercent: 55 },
        { layer: '2', yPercent: 38 },
        { layer: '3', yPercent: 24 },
        { layer: '4', yPercent: 10 },
      ];

      layers.forEach((layerObj, idx) => {
        const targets = triggerElement.querySelectorAll(`[data-parallax-layer="${layerObj.layer}"]`);
        if (!targets.length) return;
        tl.to(
          targets,
          {
            yPercent: layerObj.yPercent,
            ease: 'none',
          },
          idx === 0 ? 0 : '<'
        );
      });
    }, parallaxRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleConsultClick = () => {
    if (onOpenConsultation) {
      onOpenConsultation();
    } else if (onNavigate) {
      onNavigate('/contact-us.html');
    } else if (typeof window !== 'undefined') {
      window.location.href = '/contact-us.html';
    }
  };

  const handleExploreClick = () => {
    if (onNavigate) {
      onNavigate('/projects.html');
    } else if (typeof window !== 'undefined') {
      window.location.href = '/projects.html';
    }
  };

  return (
    <div
      className="parallax relative bg-[#060508] text-[#fffcf6] overflow-hidden"
      ref={parallaxRef}
    >
      {/* Top Section with Multi-Layer Parallax Scrolling Visuals */}
      <section className="parallax__header relative w-full h-[100dvh] min-h-[680px] overflow-hidden flex items-center justify-center">
        <div className="parallax__visuals absolute inset-0 w-full h-full">
          {/* Top dark gradient to blend cleanly with fixed navbar */}
          <div className="parallax__black-line-overflow absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#060508] via-[#060508]/75 to-transparent z-20 pointer-events-none" />

          {/* Ambient Champagne-Gold Aura Backlight */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] sm:w-[900px] h-[480px] bg-[#D4AF37]/20 blur-[150px] rounded-full pointer-events-none z-10" />

          <div data-parallax-layers className="parallax__layers relative w-full h-full overflow-hidden">
            {/* Layer 1: Royal Golden Palace Mandap Backdrop */}
            <div
              data-parallax-layer="1"
              className="parallax__layer-img absolute inset-0 w-full h-[130%] -top-[15%] pointer-events-none will-change-transform"
            >
              <img
                src={layerImages.background}
                loading="eager"
                alt="Dream Creations Grand Royal Wedding Mandap"
                className="w-full h-full object-cover brightness-[0.42] contrast-110 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060508] via-[#1a1306]/45 to-black/75" />
            </div>

            {/* Layer 2: Live Concert & Stage Lighting Depth */}
            <div
              data-parallax-layer="2"
              className="parallax__layer-img absolute inset-0 w-full h-[120%] -top-[10%] pointer-events-none opacity-45 will-change-transform"
            >
              <img
                src={layerImages.midground}
                loading="eager"
                alt="Live Musical Nights and Stage Production"
                className="w-full h-full object-cover brightness-[0.5] mix-blend-screen"
              />
            </div>

            {/* Layer 3: Centered Brand Typography */}
            <div
              data-parallax-layer="3"
              className="parallax__layer-title absolute inset-0 flex flex-col items-center justify-center z-20 px-4 text-center pointer-events-none will-change-transform"
            >
              {/* Location & Brand Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/75 backdrop-blur-xl border border-[#D4AF37]/45 shadow-[0_0_25px_rgba(212,175,55,0.28)] mb-6">
                <MapPin className="w-3.5 h-3.5 text-[#FAE082]" />
                <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#FAE082]">
                  {badge}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              </div>

              {/* Main Headline */}
              <h1 className="parallax__title text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-[#fffcf6] tracking-tight leading-none uppercase drop-shadow-[0_14px_32px_rgba(0,0,0,0.9)]">
                {title}
              </h1>

              {/* Champagne-Gold Sub-Headline */}
              <p className="mt-4 text-xl sm:text-3xl lg:text-4xl font-serif italic tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#fffcf6] via-[#FAE082] to-[#D4AF37] max-w-2xl px-2 drop-shadow-[0_4px_14px_rgba(212,175,55,0.35)]">
                {subtitle}
              </p>

              {/* Scroll Down Indicator */}
              <div className="mt-10 flex flex-col items-center gap-2 text-zinc-300 text-xs tracking-widest uppercase font-mono">
                <span>Scroll To Explore Celebrations</span>
                <div className="w-5 h-8 rounded-full border-2 border-[#D4AF37]/60 flex items-start justify-center p-1">
                  <div className="w-1 h-2 rounded-full bg-[#FAE082] animate-bounce" />
                </div>
              </div>
            </div>

            {/* Layer 4: Foreground Baraat & Fireworks Atmosphere */}
            <div
              data-parallax-layer="4"
              className="parallax__layer-img absolute inset-0 w-full h-[110%] -top-[5%] pointer-events-none opacity-30 will-change-transform"
            >
              <img
                src={layerImages.foreground}
                loading="eager"
                alt="Royal Wedding Baraat Entry & Fireworks"
                className="w-full h-full object-cover brightness-50 mix-blend-overlay"
              />
            </div>
          </div>

          {/* Deep Fade into Next Section */}
          <div className="parallax__fade absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-[#060508]/85 to-[#060508] z-20 pointer-events-none" />
        </div>
      </section>

      {/* Content Section Following Parallax */}
      <section className="parallax__content relative z-20 px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-6xl mx-auto text-center">
        {/* Luxury Emblem Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2a1f0a] to-black border border-[#D4AF37]/45 text-[#FAE082] shadow-[0_0_30px_rgba(212,175,55,0.28)] mb-8">
          <Layers className="w-8 h-8" />
        </div>

        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#fffcf6] tracking-tight leading-tight max-w-3xl mx-auto">
          Eastern India’s Bespoke Wedding &amp; Live Event Design House
        </h2>

        <p className="mt-6 text-base sm:text-lg text-zinc-300 font-light leading-relaxed max-w-2xl mx-auto">
          From grand 40-ft floral mandaps and traditional Bengali ceremonies across Siliguri, Darjeeling, Sikkim, and Dooars to arena-scale Sunburn concerts and executive corporate summits—every moment is engineered with precision and warmth.
        </p>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-12 py-6 border-y border-[#D4AF37]/25">
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-serif font-bold text-[#FAE082]">500+</div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">Events Executed</div>
          </div>
          <div className="space-y-1 sm:border-x sm:border-[#D4AF37]/25">
            <div className="text-3xl sm:text-4xl font-serif font-bold text-[#D4AF37]">1M+</div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">Guests Served</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-serif font-bold text-[#fffcf6]">100%</div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">Client Satisfaction</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <button
            type="button"
            onClick={handleConsultClick}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#b8860b] via-[#fae082] to-[#d4af37] text-[#140d03] font-bold uppercase tracking-wider text-xs shadow-[0_0_32px_rgba(212,175,55,0.45)] hover:shadow-[0_0_46px_rgba(250,224,130,0.75)] transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#140d03]" />
            <span>Book a Free Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleExploreClick}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white/[0.04] backdrop-blur-md border border-[#D4AF37]/35 hover:border-[#FAE082] hover:bg-white/[0.08] text-[#fffcf6] text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Explore Event Portfolio</span>
            <ChevronRight className="w-4 h-4 text-[#FAE082]" />
          </button>
        </div>

        {/* Trusted Bar */}
        <div className="flex items-center justify-center gap-2 mt-8 text-xs text-zinc-400">
          <ShieldCheck className="w-4 h-4 text-[#FAE082]" />
          <span>Trusted across Siliguri, Darjeeling, Gangtok, Dooars &amp; Pan-India • ESTD 2020</span>
        </div>
      </section>
    </div>
  );
}

export default ParallaxComponent;
