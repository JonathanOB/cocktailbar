"use client"
import Image from "next/image"
import Link from "next/link"
import gsap from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";

const Hero = () => {
    useGSAP(() => {
        const heroSplit = new SplitText('.title', {type: 'chars, words'});
        const subSplit = new SplitText('.sub', {type: 'words'});
        const paragraphSplit = new SplitText('.subtitle', {type: 'lines'});
        const cocktailLink = new SplitText('.cocktail-link', {type: 'lines'});

        heroSplit.chars.forEach((char) => char.classList.add('text-gradient'));
        
        gsap.from(heroSplit.chars, {
            yPercent: 500,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.07
        });

        gsap.from(subSplit.words, {
            xPercent: 150,
            opacity: 0,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.2,
            delay: 0.6
        });

        gsap.from(paragraphSplit.lines, {
            opacity: 0,
            yPercent: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.1,
            delay: 1.2
        });

        gsap.from(cocktailLink.lines, {
            opacity: 0,
            yPercent: 50,
            duration: 1.5,
            ease: 'expo.out',
            stagger: 0.1,
            delay: 1.8
        });

        gsap.timeline({
            scrollTrigger:{
                trigger: "#hero",
                start: 'top top',
                end: "bottom top",
                scrub: true
            }
        })
        .to('.right-leaf', {y:200}, 0)
        .to('.left-leaf', {y:-200}, 0)



    }, []);


  return (
    <>
        <section id="hero" className="noisy">
            <h1 className="title">CRIMSON</h1>
            <Image className="left-leaf" src={'/images/hero-left-leaf.png'} alt="leaf" width={250} height={150} />
            <Image className="right-leaf" src={'/images/hero-right-leaf.png'} alt="leaf" width={250} height={150} />
        
            <div className="body">
                <div className="content">
                    <div className="space-y-5 hidden md:block">
                        <p className="sub">Rich. Elegant. Classic</p>
                        <p className="subtitle">
                            Sip The Spirit <br /> Of Elegance
                        </p>
                    </div>

                    <div className="view-cocktails">
                        <p className="subtitle">
                            Every cocktail on our menu is a blend of premium 
                            ingredients, creative flair, and timeless recipes
                            - designed to delight your senses.
                        </p>
                        <Link className="cocktail-link" href={'#cocktails'}>View Cocktails</Link>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default Hero