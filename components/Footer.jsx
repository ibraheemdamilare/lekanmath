import React from 'react'
import { PiBuildingOfficeBold } from "react-icons/pi";
import { IoMailUnreadOutline } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className='bg-amber-900 pb-14'>
        <div>
            <hr className='bg-amber-900 -mt-2'/>
        </div>
      <div className="md:flex ">
        <div className='pl-8 pt-5 pr-4 md:basis-2/3'>
            <h1 className='text-white font-oswald text-2xl font-bold'>LekanMath Nigeria Enterprise</h1>
            <p className='pt-6 font-nunito pb-24 text-amber-50'>
                Our main goal at LekanMath Nigeria Enterprises is to provide our teeming clients with the highest quality of cocoa products for their use. Your satisfaction is our utmost priority. We look forward to satisfying your needs
            </p>
        </div>
        <div className='pl-8 pb-10 md:basis-1/3 flex gap-8
         flex-wrap md:block'>
            <p className='font-nunito md:pb-6 md:pt-5 text-amber-50 text-xl'>Connect with us</p>
            <p className='font-nunito md:pb-3  text-amber-50 flex gap-2'><span className='text-white text-3xl -mt-1.5'><PiBuildingOfficeBold  /></span> Modomo area, Ile-Ife, Osun state</p>
            <p className='font-nunito md:pb-3  text-amber-50 flex gap-2'><span className='text-white text-3xl -mt-1.5'><IoMailUnreadOutline /></span> lekanmathng@gmail.com</p>
            <div className="flex md:pb-3 justify-between md:w-1/2 gap-4">
                <FaInstagram className='text-white text-2xl cursor-pointer' />
                <FaFacebookSquare className='text-white text-2xl cursor-pointer' />
                <FaSquareXTwitter className='text-white text-2xl cursor-pointer' />              
            </div>
        </div>
      </div>
      <p className='text-nunito text-sm pl-8 font-light text-amber-50'>(c) LekanMath Nigeria Enterprise 2025. All rights reserved</p>
    </div>
  )
}

export default Footer
