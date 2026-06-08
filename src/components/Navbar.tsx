"use client"
import { navLinks } from '@/constants/constants'
import { useGSAP } from '@gsap/react'
import gsap from "@/lib/gsap";
import Image from 'next/image'

const Navbar = () => {
    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger:{
                trigger: 'nav',
                start: 'bottom top'
            }
        });

        navTween.fromTo('nav', { backgroundColor: 'transparent'}, {
                backgroundColor: "#00000050",
                backdropFilter: 'blur(10px)',
                duration: 5,
                ease: "power1.inOut"
            });
        })

  return (
    <nav>
        <div className="navContainer">
            <a href="#home" className='flex items-center gap-2'>
                <Image alt='logo' src={'/images/logo.png'} width={40} height={40}/>
                <p>
                    Crimson
                </p>
            </a>

            <ul>
                {navLinks.map((link) => (
                    <li key={link.id}>
                        <a href={`#${link.id}`}>{link.title}</a>
                    </li>
                ))}
            </ul>
        </div>
    </nav>
  )
}

export default Navbar