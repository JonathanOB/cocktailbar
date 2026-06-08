"use client";
import gsap from "@/lib/gsap";
import { SplitText } from 'gsap/all';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText);

const About = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create('#about h2', { type: 'words' });

    gsap.from(titleSplit.words, {
      opacity: 0,
      duration: 1,
      yPercent: 100,
      ease: 'expo.out',
      stagger: 0.03,
      scrollTrigger: {
        trigger: '#about',
        start: 'top center',
      },
    });

    gsap.from('.badge', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: '#about', start: 'top 65%' },
    });

    gsap.from('.sub-content > *', {
      opacity: 0,
      y: 25,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.15,
      scrollTrigger: { trigger: '.sub-content', start: 'top 80%' },
    });

    // Top grid: clip-path wipe up + zoom-out reveal
    const topDivs = gsap.utils.toArray<HTMLElement>('.top-grid > div');
    topDivs.forEach((div, i) => {
      const img = div.querySelector('img');
      gsap.from(div, {
        clipPath: 'inset(100% 0 0 0)',
        duration: 1.3,
        ease: 'expo.out',
        delay: i * 0.12,
        scrollTrigger: { trigger: '.top-grid', start: 'top 80%' },
      });
      if (img) {
        gsap.from(img, {
          scale: 1.35,
          duration: 1.5,
          ease: 'power2.out',
          delay: i * 0.12,
          scrollTrigger: { trigger: '.top-grid', start: 'top 80%' },
        });
      }
    });

    // Bottom grid: same treatment, slightly more stagger
    const bottomDivs = gsap.utils.toArray<HTMLElement>('.bottom-grid > div');
    bottomDivs.forEach((div, i) => {
      const img = div.querySelector('img');
      gsap.from(div, {
        clipPath: 'inset(100% 0 0 0)',
        duration: 1.3,
        ease: 'expo.out',
        delay: i * 0.18,
        scrollTrigger: { trigger: '.bottom-grid', start: 'top 80%' },
      });
      if (img) {
        gsap.from(img, {
          scale: 1.35,
          duration: 1.5,
          ease: 'power2.out',
          delay: i * 0.18,
          scrollTrigger: { trigger: '.bottom-grid', start: 'top 80%' },
        });
      }
    });
  });

  return (
    <div id="about">
      <div className="mb-16 md:px-0 px-5">
        <div className="content">
          <div className="md:col-span-8">
            <p className="badge">Master Crafted</p>
            <h2>
              Where patience meets craft <span className="text-white">—</span>
              from grain to glass
            </h2>
          </div>

          <div className="sub-content">
            <p>
              Every bottle of Crimson is a testament to patience — from hand-selected grain to years of quiet maturation in oak. That dedication is what turns a fine whiskey into an unforgettable experience.
            </p>

            <div>
              <p className="md:text-3xl text-xl font-bold">
                <span>4.5</span>/5
              </p>
              <p className="text-sm text-white-100">
                Trusted by 12,000+ connoisseurs
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="top-grid">
        <div className="md:col-span-3">
          <div className="noisy" />
          <img src="/images/abt1.png" alt="grid-img-1" />
        </div>

        <div className="md:col-span-6">
          <div className="noisy" />
          <img src="/images/abt2.png" alt="grid-img-2" />
        </div>

        <div className="md:col-span-3">
          <div className="noisy" />
          <img src="/images/abt5.png" alt="grid-img-5" />
        </div>
      </div>

      <div className="bottom-grid">
        <div className="md:col-span-8">
          <div className="noisy" />
          <img src="/images/abt3.png" alt="grid-img-3" />
        </div>

        <div className="md:col-span-4">
          <div className="noisy" />
          <img src="/images/abt4.png" alt="grid-img-4" />
        </div>
      </div>
    </div>
  );
};

export default About;
