'use client';

import { allDrinks } from "@/constants/constants";
import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from '@/lib/gsap';
import { SplitText } from 'gsap/all';

const Menu = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const directionRef = useRef(1);
  const totalDrinks = allDrinks.length;

  const goToSlide = (index: number) => {
    const newIndex = (index + totalDrinks) % totalDrinks;
    if (newIndex === currentIndex) return;
    // Pick the shorter-path direction, handling wrap-around correctly
    const fwd = (newIndex - currentIndex + totalDrinks) % totalDrinks;
    const bwd = (currentIndex - newIndex + totalDrinks) % totalDrinks;
    directionRef.current = fwd <= bwd ? 1 : -1;
    setCurrentIndex(newIndex);
  };

  const getDrinkAt = (offset: number) =>
    allDrinks[(currentIndex + offset + totalDrinks) % totalDrinks];

  const currentDrink = getDrinkAt(0);
  const prevDrink    = getDrinkAt(-1);
  const nextDrink    = getDrinkAt(1);

  // ─── Per-slide: image + text animations ──────────────────────────────────
  // Entrance is handled by HorizontalSection (horizontal slide transition).
  useGSAP(() => {
    const dir = directionRef.current;

    // Bottle slides in from the direction of travel
    gsap.fromTo('.cocktail img',
      { xPercent: dir * 80, opacity: 0, scale: 0.88 },
      { xPercent: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' }
    );

    // Drink name: 3-D flip-in per character
    gsap.set('#title', { perspective: 600 });
    const titleSplit = SplitText.create('#title', { type: 'chars' });
    gsap.from(titleSplit.chars, {
      opacity:  0,
      yPercent: 100,
      rotateX:  -90,
      stagger:  0.04,
      duration: 0.85,
      ease:     'expo.out',
    });

    // "Tasting notes:" label
    gsap.from('.info p:first-child', {
      opacity: 0, y: 12, duration: 0.5, ease: 'power2.out',
    });

    // Details block
    gsap.from('.details h2', {
      yPercent: 50, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.15,
    });
    gsap.from('.details p', {
      yPercent: 30, opacity: 0, duration: 0.7, ease: 'power2.out', delay: 0.28,
    });
  }, [currentIndex]);

  return (
    <section id="menu" aria-labelledby="menu-heading">
      <img src="/images/slider-left-leaf.png"  alt="" id="m-left-leaf"  aria-hidden="true" />
      <img src="/images/slider-right-leaf.png" alt="" id="m-right-leaf" aria-hidden="true" />

      <h2 id="menu-heading" className="sr-only">Whiskey Menu</h2>

      <nav className="cocktail-tabs" aria-label="Whiskey Navigation">
        {allDrinks.map((drink, index) => (
          <button
            key={drink.id}
            className={index === currentIndex
              ? 'text-white border-white'
              : 'text-white/50 border-white/50'}
            onClick={() => goToSlide(index)}
          >
            {drink.name}
          </button>
        ))}
      </nav>

      <div className="content">
        <div className="arrows">
          <button className="text-left" onClick={() => goToSlide(currentIndex - 1)}>
            <span>{prevDrink.name}</span>
            <img src="/images/left-arrow.png" alt="Previous" aria-hidden="true" />
          </button>

          <button className="text-right" onClick={() => goToSlide(currentIndex + 1)}>
            <span>{nextDrink.name}</span>
            <img src="/images/right-arrow.png" alt="Next" aria-hidden="true" />
          </button>
        </div>

        <div className="cocktail">
          <img src={currentDrink.image} alt={currentDrink.name} className="object-contain" />
        </div>

        <div className="recipe">
          <div className="info">
            <p>Tasting notes:</p>
            <p id="title">{currentDrink.name}</p>
          </div>

          <div className="details">
            <h2>{currentDrink.title}</h2>
            <p>{currentDrink.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
