import React from 'react'
import Footer from '../components/Footer'

const Contact = () => {
  return (
    <div >
    <div className='bg-amber-100'>
      <p className='font-oswald text-4xl text-center text-amber-900 pt-16 pb-20'>Contact us for bookings and enquiries </p>

      <form action="submit" className='grid items-center'>
        <input type="text" required placeholder='Name*' className='border-b-2 border-amber-900 w-[80%] mx-auto placeholder:text-amber-900 h-16 placeholder:font-nunito placeholder: active:border-0 hover:bg-amber-200 font-nunito pl-3 text-amber-900 focus:outline-none mb-10' />

        <input type="text" required placeholder='Email*' className='border-b-2 border-amber-900 w-[80%] mx-auto placeholder:text-amber-900 h-16 placeholder:font-nunito placeholder: active:border-0 hover:bg-amber-200 font-nunito pl-3 text-amber-900 focus:outline-none mb-10' />

        <input type="text" required placeholder='Message*' className='border-b-2 border-amber-900 w-[80%] mx-auto placeholder:text-amber-900 h-28 placeholder:font-nunito placeholder: active:border-0 hover:bg-amber-200 font-nunito pl-3 text-amber-900 focus:outline-none mb-10' />

        <input type="number" required placeholder='Phone number*' pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}" className='border-b-2 border-amber-900 w-[80%] mx-auto placeholder:text-amber-900 h-16 placeholder:font-nunito placeholder: active:border-0 hover:bg-amber-200 font-nunito pl-3 text-amber-900 focus:outline-none mb-10'/>

        <button className=' border-2 border-amber-900 w-fit mx-auto mb-16 px-7 py-3 cursor-pointer text-lg font-nunito text-amber-900 rounded-full'>
            Submit
        </button>
        
      </form>

      <h1 className='text-center font-nunito text-2xl text-amber-900 font-bold pb-4'>
        Better still, visit us in person!
      </h1>
      <p className='text-center font-nunito w-[90%] mx-auto text-amber-900 font-light pb-16'>
        We will love to hear from you and discuss how we can partner to move your business forward
      </p>
    </div>
    <Footer />
    </div>
  )
}

export default Contact
