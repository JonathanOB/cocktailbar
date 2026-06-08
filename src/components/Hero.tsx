"use client"
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const heroSplit = new SplitText(".title", { type: "chars,words" });
    const paragraphSplit = new SplitText(".subtitle", { type: "lines" });

    heroSplit.chars.forEach((char) => char.classList.add("text-gradient"));

    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
    });

    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.06,
      delay: 1,
    });

    const arrow = document.querySelector(".arrow");
    const vid = document.querySelector(".hero-vid");

    gsap.set(vid, { y: 500, x: 0 });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".right-leaf", { y: 200, x: 0 }, 0)
      .to(".left-leaf", { y: -300, x: 0 }, 0)
      .to(vid, { y: 0, x: 0 }, 0)
      .to(arrow ?? [], { y: 200, x: 0 }, 0);

    const startValue = isMobile ? "top top" : "top top";
    const endValue = isMobile ? "150% top" : "100% top";

    const video = videoRef.current;
    if (!video) return;

    const setupVideoScrub = () => {
      const tl = gsap.timeline({
          scrollTrigger: {
          trigger: "#hero",     // ✅ pin the hero, not the absolute video div
          start: startValue,
          end: endValue,
          scrub: true,
          pin: true,
          },
      });

      tl.fromTo(
        video, {
          currentTime: 1},
          {currentTime: video.duration, ease: "none"});
    };

    // ✅ handles both cached (already loaded) and fresh loads
    if (video.readyState >= 1) {
    setupVideoScrub();
    } else {
    video.addEventListener("loadedmetadata", setupVideoScrub, { once: true });
    }


    }, []);

  return (
    <>
      <section id="hero" className="noisy">
        <h1 className="title">CRIMSON</h1>

        <img
          src="/images/hero-left-leaf.png"
          alt="left-leaf"
          className="left-leaf"
        />
        <img
          src="/images/hero-right-leaf.png"
          alt="right-leaf"
          className="right-leaf"
        />

        <div className="body">
          <img src="/images/arrow.png" alt="arrow" className="arrow" />

          <div className="content">
            <div className="space-y-5 hidden md:block">
              <p>Rich in Spirit. Refined by Time.</p>
              <p className="subtitle">
                A Whiskey Worth<br /> The Wait
              </p>
            </div>

            <div className="view-cocktails">
              <p className="subtitle">
                Every bottle of Crimson is shaped by time, crafted with care, and defined by a character that lingers long after the final sip.
              </p>
              <a href="#cocktails">Explore Crimson</a>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ absolute inset-0 kept — video overlays hero and scrolls with it since hero is pinned */}
      <div className="video absolute inset-0">
        <video
          className="hero-vid"
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          src="/videos/grok.mp4"
        />
      </div>
    </>
  );
};

export default Hero;