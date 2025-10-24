import React from 'react'
import videoSource from '../assets/hero.mp4'
import logo from '../assets/logo.png'
import hero from '../assets/hero.jpeg'


const HeroSection = () => {
    return (
        <section className="relative flex h-screen items-center justify-center ">
            <div className="absolute inset-0 -z-20  w-full h-full overflow-hidden">
                <video
                    className="w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={hero}
                    src={videoSource}>   </video>
            </div>
            <div className="absolute inset-0 -z-10 
            bg-linear-to-b from-transparent to-black"></div>
            <div className="relative z-20 flex flex-col items-center justify-center text-center h-screen pb-20">
                <img src={logo} alt="restaura" className="p-4 w-full object-contain" />

            </div>
        </section>

    )
}

export default HeroSection
