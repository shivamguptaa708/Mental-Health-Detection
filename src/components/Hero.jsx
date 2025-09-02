import React from "react";
import hero from "../assets/hero.jpg"
import { IoArrowForwardCircleSharp } from "react-icons/io5";
import Services from "./Services";
import Navbar  from "./Navbar";

const Hero = () => {
    return (
        <div>
          <Navbar />
             <section id='home' className='h-screen bg-gray-900 text-white flex items-center pt-28 md:h-screen'>
            <div className='conatiner mx-auto flex flex-col md:flex-row items-center justify-between p-8 overflow-y-hidden gap-12 h-full' >
                {/* left side */}
                <div className='md:w-1/2'>
                <h1 className="text-4xl font-semibold mb-4 md:w-3/5 leading-snug">Start Your Journey
                 to Mental Wellness</h1>
                    <p className="text-lg mb-12 md:pr-8">We lower our stress levels, we get to know our pain, we connect better,<br />
                    we Improve our focus, and we're kinder to ourselves. <br /> Let us walk you through 
                    the basics in our new mindful guide on how to meditate.</p>

                <button className=' text-white bg-green-900 hover:bg-green-700 px-4 py-3.5 font-medium rounded-md'>
                    <a href="#taketest" className='flex gap-1 items-center'>
                        <span>Take Assessment</span>
                        <IoArrowForwardCircleSharp />
                    </a>
                </button>

                </div>

                {/* right side */}
                <div className='md:w-1/2 h-full '>
                    <img src={hero} alt="" className="w-full object-cover py-20 rounded-full "/>
                </div>




            </div>
           
        </section>
        <Services />
        </div>
     
        
    )
}

export default Hero