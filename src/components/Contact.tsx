"use client"
import { openingHours, socials, storeInfo } from "@/constants/constants"
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/all'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from '@/lib/gsap'

gsap.registerPlugin(ScrollTrigger, SplitText);

const Contact = () => {
  useGSAP(() => {
    // ── Leaf parallax — scroll-driven ──────────────────────────────────────
    gsap.timeline({
      scrollTrigger: {
        trigger: '#contact',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
    })
      .to('#f-left-leaf',  { y: -100, x: 20, rotation: -10 }, 0)
      .to('#f-right-leaf', { y:   50, x: -20, rotation:  8 }, 0);

    // ── Entrance animations ────────────────────────────────────────────────
    gsap.set('#contact h2', { perspective: 600 });
    const titleSplit = SplitText.create('#contact h2', { type: 'chars' });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 70%',
      },
    });

    tl
      // Heading: chars flip in with a 3-D rotation
      .from(titleSplit.chars, {
        opacity:  0,
        yPercent: 100,
        rotateX:  -90,
        stagger:  0.025,
        duration: 0.9,
        ease:     'expo.out',
      })
      // Info blocks: staggered wipe up from bottom
      .from('#contact .content > div', {
        opacity:  0,
        y:        40,
        clipPath: 'inset(100% 0 0 0)',
        stagger:  0.12,
        duration: 0.75,
        ease:     'expo.out',
      }, '-=0.5')
      // Bottle image slides in from the right
      .from('.drink-img', {
        opacity:  0,
        xPercent: 40,
        duration: 1.2,
        ease:     'power3.out',
      }, '-=0.8');

    // ── Hover interactivity — social icons ─────────────────────────────────
    gsap.utils.toArray<HTMLElement>('#contact a[aria-label]').forEach(link => {
      link.addEventListener('mouseenter', () =>
        gsap.to(link, { scale: 1.25, y: -5, duration: 0.25, ease: 'back.out(2)' })
      );
      link.addEventListener('mouseleave', () =>
        gsap.to(link, { scale: 1, y: 0, duration: 0.3, ease: 'power2.out' })
      );
    });

    // ── Hover interactivity — info blocks ──────────────────────────────────
    gsap.utils.toArray<HTMLElement>('#contact .content > div').forEach(div => {
      div.addEventListener('mouseenter', () =>
        gsap.to(div, { y: -6, duration: 0.3, ease: 'power2.out' })
      );
      div.addEventListener('mouseleave', () =>
        gsap.to(div, { y: 0, duration: 0.35, ease: 'power2.inOut' })
      );
    });
  });

  return (
    <footer id="contact">
      <img src="/images/footer-right-leaf.png" alt="" id="f-right-leaf" aria-hidden="true" />
      <img src="/images/footer-left-leaf.png"  alt="" id="f-left-leaf"  aria-hidden="true" />
      <img src="/images/footer-drinks.png"      alt="" className="drink-img" aria-hidden="true" />

      <div className="content">
        <h2>Where to Find Us</h2>

        <div>
          <h3>Visit Our Bar</h3>
          <p>{storeInfo.address}</p>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p>
            <a href={`tel:${storeInfo.contact.phone}`} className="hover:text-yellow transition-colors">
              {storeInfo.contact.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${storeInfo.contact.email}`} className="hover:text-yellow transition-colors">
              {storeInfo.contact.email}
            </a>
          </p>
        </div>

        <div>
          <h3>Open Every Day</h3>
          {openingHours.map((time) => (
            <p key={time.day}>{time.day} : {time.time}</p>
          ))}
        </div>

        <div>
          <h3>Socials</h3>
          <div className="flex-center gap-5">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                <img src={social.icon} alt={social.name} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
