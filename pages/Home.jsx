import React from 'react'
import cocoa from "/cocoa.png"
import { GoArrowUpRight } from 'react-icons/go'
import { Link } from 'react-router-dom'
import Sharpdev from '/sharpdev.jpg'
import Image from '/image.jpg'
import Staff from '/staff.jpg'
import { GiSellCard } from "react-icons/gi";
import { FaWarehouse } from "react-icons/fa";
import { LiaChalkboardTeacherSolid } from "react-icons/lia";
import { MdEmojiTransportation } from "react-icons/md";
import { LiaCertificateSolid } from "react-icons/lia";
import { PiTractorBold } from "react-icons/pi";
import { PiPlantFill } from "react-icons/pi";
import { PiPackageDuotone } from "react-icons/pi";
import Areas from '../components/Areas'
import Symbol from '../components/Symbol'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className='bg-amber-100'>
      <section className='bg-amber-100 h-full pb-10 md:flex md:flex-row-reverse block md:pt-16'>
        <div className='md:basis-1/2 flex justify-center items-center mx-auto'>
          <img src={cocoa} alt="cocoa pod image"/>
        </div>
        
        <div className='md:basis-1/2'>
          <div className="flex justify-center mx-7">
          <h1 className='font-oswald text-amber-950 text-6xl'>Experience The Freshness and Quality of Cocoa</h1>
        </div>
          <div className="pl-6 mt-4 w-[95%]">
          <h1 className='font-nunito text-amber-950 text-md font-light'>Indulge yourself in an exquisite journey and experience the unparalleled freshness and quality of our cocoa product. Sourced from the heart of Nigeria's cocoa producing states, our commitment to excellence ensures each cocoa bean carries the essence of superior agricultural practices.</h1>
        </div>
      <div className='flex w-full justify-center mt-20'>
        <Link to={'/services'} >
        <div className=' font-nunito h-10 bg-amber-900 w-fit px-6 py-6 rounded-lg text-white flex font-bold justify-center items-center text-[16px] mt-6 cursor-pointer'>
              Explore Our Services <span className='pl-1'><GoArrowUpRight/></span>
            </div></Link>
        </div>
      </div>

    </section>


    <section className='px-4 bg-white pt-28 pb-10 mt-6'>
        <div className="flex justify-center">
          <p className='font-nunito text-2xl text-amber-900 font-bold'>Our Partners</p>
        </div>
        <marquee className="mt-24" behavior="" direction="left">
         <div className="flex gap-24">
           <img src={Sharpdev} className='w-32 h-32' alt="logo of partner" />
           <img src={Sharpdev} className='w-32 h-32' alt="logo of partner" />
           <img src={Sharpdev} className='w-32 h-32' alt="logo of partner" />
           <img src={Sharpdev} className='w-32 h-32' alt="logo of partner" />
           <img src={Sharpdev} className='w-32 h-32' alt="logo of partner" />
         </div>
        </marquee>
      </section>


      <section className="bg-amber-100 w-full pt-8 pb-20">
        <p className='font-nunito text-md md:text-2xl md:font-extrabold w-full text-center pb-8 font-bold text-amber-900'>What we do at LekanMath Nigeria Enterprises</p>
        <div className="flex justify-center">
          <p className='px-4 text-center font-nunito text-amber-900 font-light md:w-4/5'>At LekanMath Nigeria Enterprises, we specialize in the buying and selling of quality cocoa beans that have been planted and processed using the best techniquee and procedure out there with the best interest of farmers as well as the end users at heart. Our products are of the highest quality that you can see in the market and a trial will surely convince you. Whether you are a buyer looking for where to get the best cocoa bean product, or a seller loooking for where to purchase the best cocoa bean in the market, where are here for you. Book an appointment with us today and lets do business together.</p>
        </div>

      </section>

      <section className="md:flex gap-4 justify-around px-2 pb-14 bg-amber-100">
        <div className="border-6 rounded-lg border-white">
          <img src={Image} className='h-72 w-full' alt="" />
          <p className='font-nunito text-xl text-amber-900 text-center font-bold my-4'>Quality Product</p>
          <p className='text-center pb-16 px-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt numquam perferendis, sit, cupiditate laborum commodi quos aspernatur quae sed dolores assumenda consectetur suscipit sunt, velit aperiam? Similique ducimus rem quas, veritatis voluptatum quam quibusdam accusamus deserunt porro id sit libero! Autem explicabo iure</p>
        </div>

         <div className="border-6 mt-8 md:mt-0 rounded-lg border-white">
          <img src={Image} className='h-72 w-full' alt="" />
          <p className='font-nunito text-xl text-amber-900 text-center font-bold my-4'>Quality Product</p>
          <p className='text-center pb-16 px-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt numquam perferendis, sit, cupiditate laborum commodi quos aspernatur quae sed dolores assumenda consectetur suscipit sunt, velit aperiam? Similique ducimus rem quas, veritatis voluptatum quam quibusdam accusamus deserunt porro id sit libero! Autem explicabo iure</p>
        </div>

         <div className="border-6 mt-8 md:mt-0 rounded-lg border-white">
          <img src={Image} className='h-72 w-full' alt="" />
          <p className='font-nunito text-xl text-amber-900 text-center font-bold my-4'>Quality Product</p>
          <p className='text-center pb-16 px-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt numquam perferendis, sit, cupiditate laborum commodi quos aspernatur quae sed dolores assumenda consectetur suscipit sunt, velit aperiam? Similique ducimus rem quas, veritatis voluptatum quam quibusdam accusamus deserunt porro id sit libero! Autem explicabo iure</p>
        </div>
      </section>
      <div className='w-full flex justify-center pb-14'>
        <Link to={'/contact'} className='font-nunito h-10 bg-amber-900 w-44 rounded-lg text-white flex justify-center items-center text-[15px] mt-6 cursor-pointer'>
              Contact Us <span className='pl-1'><GoArrowUpRight/></span>
            </Link>
      </div>

    <div className='bg-white py-10 px-10'>
        <h1 className='font-nunito font-bold text-amber-900 text-2xl pb-10'>
          Area of Focus
        </h1>

      <section className='py-6 md:flex md:justify-between md:gap-4'>

        <div className='bg-amber-50 py-6 md:mb-0 mb-12 md:flex md:items-center md:basis-1/3'>
          <Areas icon={<GiSellCard/>} header={'Produce Merchants'} body={'We deal with the buying of farm produce from farmers and selling of farm produce to our partners and clients all over the country and beyond.'}/>
        </div>

      <div className='bg-amber-50 py-6  md:flex md:items-center md:basis-2/3'>
         <Areas icon={<FaWarehouse/>} header={'Warehousing'} body={'We have state-of-the-art facility in our company that we utilize in preserving our cocoa bean in the best condition possible thereby producing a safe haven for agricultural products in our facility. You can be rest assured that your agricultural produce are in perfect conditions throghout their stay in our facility.'}/>
        </div>
      </section>

            <section className='py-6 md:flex md:justify-between md:gap-4'>

        <div className='bg-amber-50 py-6 md:mb-0  mb-12 md:flex md:items-center md:basis-2/3'>
         <Areas icon={<LiaChalkboardTeacherSolid/>} header={'Trainings'} body={'We offer training services to farmers on industry best practices on processing and preserving their farm produce. This service is intended to assist our customers to maximize profit from the sale of their produce to us while also ensuring that we get the best product for our clients and partners.'}/>
        </div>

      <div className='bg-amber-50 py-6 md:flex md:items-center md:basis-1/3'>
         <Areas icon={<MdEmojiTransportation/>} header={'Haulage'} body={'We also engage in haulage service where we deliver produce to our clients for an extra charge. With our haulage services, you can be rest assured that your produce will get to your doorstep without stress or hassle.'}/>
        </div>
      </section>

      </div>

      <section className='bg-white block md:flex md:gap-4'>

        <div className="bg-white md:basis-2/3 pt-10 pb-6">
        <h1 className='font-nunito font-bold text-amber-900 text-xl pb-4 pl-8 '>
          High Quality Agricultural Products
        </h1>
        <p className='font-nunito pb-6 text-md w-full pl-8 pr-4' >
          Our main goal at LekanMath Nigeria Enterprises is to provide our teeming clients with the highest quality of cocoa products for their use. Contact us for business
        </p>
         <div className='w-full pl-8 pb-14'>
        <Link to={'/contact'} className='font-nunito h-10 bg-amber-900 w-44 rounded-lg text-white flex justify-center items-center text-[15px] mt-6 cursor-pointer'>
              Contact Us <span className='pl-1'><GoArrowUpRight/></span>
            </Link>
      </div>
      </div>
      <div className='flex flex-wrap justify-center md:basis-1/3 gap-x-28 px-8'>
        <Symbol icon={<LiaCertificateSolid />} text={'Quality'}/>
        <Symbol icon={<PiPlantFill />} text={'Fresh'}/>
        <Symbol icon={<PiTractorBold />} text={'Processed'}/>
        <Symbol icon={<PiPackageDuotone />} text={'Packaged'}/>
      </div>
      </section>

        <marquee className="py-24 bg-white" behavior="" direction="left">
         <div className="flex gap-24">
           <img src={Image} className='w-56 h-72' alt="image of staff" />
           <img src={Staff} className='w-56 h-72' alt="logo of partner" />
            <img src={Image} className='w-56 h-72' alt="image of staff" />
           <img src={Staff} className='w-56 h-72' alt="logo of partner" />
         </div>
        </marquee>

        <Footer />
    </div>
  )
}

export default Home
