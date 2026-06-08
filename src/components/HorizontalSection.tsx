'use client';

import { useGSAP } from '@gsap/react';
import gsap from '@/lib/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Distilling from './Distilling';
import Menu from './Menu';

gsap.registerPlugin(ScrollTrigger);

const BARREL_CLIP = 'polygon(30% 0%, 70% 0%, 85% 8%, 100% 25%, 100% 50%, 100% 75%, 85% 92%, 70% 100%, 30% 100%, 15% 92%, 0% 75%, 0% 50%, 0% 25%, 15% 8%)';
const FULL_CLIP   = 'polygon(0% 0%, 100% 0%, 100% 8%, 100% 25%, 100% 50%, 100% 75%, 100% 92%, 100% 100%, 0% 100%, 0% 92%, 0% 75%, 0% 50%, 0% 25%, 0% 8%)';

const HorizontalSection = () => {
  useGSAP(() => {
    // Remove #menu's top margin so both panels sit flush side-by-side
    gsap.set('#menu', { marginTop: 0 });
    // Prime the barrel clip before first paint
    gsap.set('#distillery-img', { clipPath: BARREL_CLIP });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#horizontal-wrapper',
        pin: true,
        scrub: 1.5,
        anticipatePin: 1,
        // 250% of the wrapper height gives ~2.5× viewport of scroll distance
        end: '+=250%',
      },
    });

    // ── Phase 1: Distilling — barrel morphs into full image ──────────────────
    tl
      .to('#art .will-fade', {
        opacity: 0,
        stagger: 0.15,
        ease: 'power1.inOut',
        duration: 0.5,
      })
      .to('#distillery-img', {
        clipPath: FULL_CLIP,
        ease: 'power2.inOut',
        duration: 1.5,
      })
      .to('#masked-content', {
        opacity: 1,
        ease: 'power1.inOut',
        duration: 0.8,
      })
      // Let the full image breathe before sliding away
      .to({}, { duration: 0.6 });

    // ── Phase 2: Horizontal slide ────────────────────────────────────────────
    // xPercent: -50 moves the 200vw track by exactly 100vw (one full panel)
    tl.to('#horizontal-track', {
      xPercent: -50,
      ease: 'power2.inOut',
      duration: 1.8,
    });
  }, []);

  return (
    /*
     * overflow-hidden clips the off-screen Menu panel on the right.
     * min-h-dvh gives ScrollTrigger a concrete height to calculate end offset.
     */
    <div id="horizontal-wrapper" className="overflow-hidden relative min-h-dvh">
      <div id="horizontal-track" className="flex w-[200vw]">
        {/* Panel 1 — Distilling */}
        <div className="w-[100vw] min-h-dvh flex-shrink-0">
          <Distilling />
        </div>
        {/* Panel 2 — Menu */}
        <div className="w-[100vw] min-h-dvh flex-shrink-0">
          <Menu />
        </div>
      </div>
    </div>
  );
};

export default HorizontalSection;
