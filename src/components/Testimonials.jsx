import React from 'react'
import { assets, testimonialsData } from '../assets/assets';
import { motion } from "motion/react"
const Testimonials = () => {
  return (
    <motion.div
    initial={{opacity:0,x:100}}
      transition={{duration:1}}
      whileInView={{opacity:1,x:0}}
      viewport={{once:true}}
     className='container mx-auto  py-10 lg:px-32 w-full overflow-hidden '
      id='Testimonails'>
        <h1 className=' text-center text-2xl  font-bold sm:text-4xl mb-2 
       '>Customer <span className='underline decoration-1 underline-offset-4 font-light'>Testiomonails</span></h1>
        <p className='mx-auto mb-12 text-center max-w-72 text-gray-500 '>Real Stories from Those Who Found Home with Us</p>
        <div className='flex flex-wrap justify-center gap-8'>
            {testimonialsData.map((testimonail,index)=>(
                <div key={index} className='max-w-[340px] rounded px-8 py-12 text-center border border-gray-200 shadow-lg'>
                    <img src={testimonail.image} className='w-20 h-20 rounded-full
                      mx-auto mb-4' alt="testimonail.alt" />
                      <h2 className='text-xl text-gray-700 font-medium'>{testimonail.name}</h2>
                      <p className='text-gray-500 mb-4 text-sm'>{testimonail.title}</p>
                      <div className='flex  justify-center gap-1 text-red-500 mb-4'>
                        {
                            Array.from({length:testimonail.rating},(item,index)=>(
                                <img key={index} src={assets.star_icon} alt="" />
                            ))
                        }
                      </div>
                      <p className='text-gray-600'>{testimonail.text}</p>
                </div>
            ))}
        </div>
    </motion.div>
    
  )
}

export default Testimonials;