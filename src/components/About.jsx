import about from '../assets/about.jpeg'
import { ABOUT } from '../constants'

const About = () => {
  return (      
    <section>
        <div className="container mx-auto mb-8"  id='about'/>
        <h2 className="mb-8 text-center text-3xl  tracking-tighter lg:text-4xl  ">About Us</h2>
        <div className="flex  flex-wrap">
            <div className="w-full px-4 lg:w-1/2">
            <img src={about} alt="About Us" className="rounded-3xl lg:-rotate-3 shadow-md" />
        </div>
        <div className="w-full px-2 lg:w-1/2 lg:pl-12">
            <h2 className="text-4xl lg:text-6xl font-bold">
                {ABOUT.header}
            </h2>
            <div className="mb-8 mt-1  h-2 w-36 bg-rose-300  lg:-rotate-3"></div>
                <p className="m-8  text-2xl  leading-relaxed tracking-tighter lg:max-w-xl">
                    {ABOUT.content}
                </p>
            </div>

        </div>
    </section>
  )
}

export default About
