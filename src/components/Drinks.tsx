"use client";
import { useGSAP } from '@gsap/react';
import gsap from '@/lib/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/all';
import { drinkList, cocktailList } from '@/constants/constants';

gsap.registerPlugin(ScrollTrigger, SplitText);

const Drinks = () => {
  useGSAP(() => {
    // Leaves: dramatic parallax with rotation and scale
    gsap.timeline({
      scrollTrigger: {
        trigger: '#cocktails',
        start: 'top 85%',
        end: 'bottom 20%',
        scrub: 1.5,
      }
    })
      .from('#c-left-leaf', { x: -130, y: 180, rotation: -20, scale: 0.75 }, 0)
      .from('#c-right-leaf', { x: 130, y: 230, rotation: 20, scale: 0.75 }, 0);

    // Heading char-level split reveals
    const popularSplit = SplitText.create('.popular h2', { type: 'chars' });
    const lovedSplit = SplitText.create('.loved h2', { type: 'chars' });

    gsap.from(popularSplit.chars, {
      opacity: 0,
      yPercent: 80,
      stagger: 0.04,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.popular h2', start: 'top 88%' },
    });

    gsap.from(lovedSplit.chars, {
      opacity: 0,
      yPercent: 80,
      stagger: 0.04,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.loved h2', start: 'top 88%' },
    });

    // List items slide in from opposite sides
    gsap.from('.popular li', {
      opacity: 0,
      x: -70,
      stagger: 0.1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.popular ul', start: 'top 88%' },
    });

    gsap.from('.loved li', {
      opacity: 0,
      x: 70,
      stagger: 0.1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.loved ul', start: 'top 88%' },
    });
  });

  return (
    <section id="cocktails" className="noisy">
      <img src="/images/cocktail-left-leaf.png" alt="l-leaf" id="c-left-leaf" />
      <img src="/images/cocktail-right-leaf.png" alt="r-leaf" id="c-right-leaf" />

      <div className="list">
        <div className="popular">
          <h2>Signature Expressions:</h2>

          <ul>
            {drinkList.map(({ name, country, detail, price }) => (
              <li key={name}>
                <div className="md:me-28">
                  <h3>{name}</h3>
                  <p>{country} | {detail}</p>
                </div>
                <span>- {price}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="loved">
          <h2>Crafted Cocktails:</h2>

          <ul>
            {cocktailList.map(({ name, country, detail, price }) => (
              <li key={name}>
                <div className="me-28">
                  <h3>{name}</h3>
                  <p>{country} | {detail}</p>
                </div>
                <span>- {price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Drinks;
