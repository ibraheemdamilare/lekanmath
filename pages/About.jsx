import React from 'react'
import Footer from '../components/Footer'
import { motion } from "motion/react"

const About = () => {
  return (

    <>

     <div className='bg-amber-100 flex justify-center py-10'>


      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{duration: 3}} className='bg-white px-9 w-3/4 pb-10 mt-8'>
        <h1 className='font-oswald text-4xl text-amber-900 py-6'>About Us</h1>
        <h1 className='font-nunito text-2xl text-amber-900 pb-4'>A brief outline of our history</h1>
        <hr className='h-1 bg-amber-900 w-full' />
        <p className='font-nunito text-[16px] pt-6 pb-12'>
        LekanMath Nigeria Enterprise is one of the top company in Nigeria that deals with the buying and selling of quality cocoa beans. Our products are sourced from the best farms in the country and they are packaged and processed using the industry best practices. We also buy cocoa beans from farmers at a fair price that guarantees high profit for the farmers without compromising the interest of our teeming customers. We have been in the business of buying and selling cocoa beans from over 15 years and we keep getting better and better as the years pass by.
      </p>
      </motion.div>
      
         
    </div>


    <div className='bg-amber-100 flex justify-center py-10'>


      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{duration: 3}} className='bg-white px-9 w-3/4 pb-10 mt-8'>
        <h1 className='font-nunito font-bold text-2xl text-amber-900 py-6'>Our CEO</h1>
        <hr className='h-1 bg-amber-900 w-full' />
        <p className='font-nunito text-[16px] pt-6 pb-12'>
        LekanMath Nigeria Enterprise is proudly owned by Mr. Olalekan Damola Eminent. He is a seasoned agriculturist with over 20 years cumulative work experience in the field. He is a graduate of Industrial Chemistry from the prestigious Obafemi Awolowo University. He has worked in different capacity in the field of agricultural produce procurement and he is using his wealth of experience to guide the company towards remarkable success. He is currently enrolled for his doctorate degree in Agricultural engineering where he plan to gain more knolwedge that will assist the company to gain updated knowledge in the handling of farm produce in order to serve our customer base better.
      </p>
      </motion.div>
      

                 
    </div>


    <div className='bg-amber-100 flex justify-center py-10'>


      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{duration: 3}} className='bg-white px-9 w-3/4 pb-10 mt-8'>
        
        <h1 className='font-nunito font-bold text-2xl text-amber-900 py-6'>Location</h1>
        <hr className='h-1 bg-amber-900 w-full' />
        <p className='font-nunito text-[16px] pt-6 pb-12'>
        The company is located in the heart of Ile-Ife which is located in Osun State, South-West Nigeria which is the agricultural hub of the country. This strategic location of our company make it easy for us to directly interact with farmers and is responsible for us having access to quality farm produce all round the year.
      </p>
      </motion.div>
      

                 
    </div>

    <Footer />
    </>
    
   
    
  )
}

export default About
