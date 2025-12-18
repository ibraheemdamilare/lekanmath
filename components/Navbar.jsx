import React, { useState } from 'react'
import Logo from '../src/assets/logo.jpg'
import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlineClose } from "react-icons/md";
import { GoArrowUpRight } from "react-icons/go";
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
    const [open, setOpen] = useState(true)
  return (
<section className='border-amber-100 border-b-2 pb-2'>
{/* Mobile view navbar */}
    <section className='px-2 flex md:hidden w-full bg-white justify-between '>
      <div className='mt-8'>
        {open ? <GiHamburgerMenu className='text-amber-900 text-3xl cursor-pointer' onClick={()=>{setOpen(!open)}} /> : <MdOutlineClose className='text-amber-900 text-3xl cursor-pointer' onClick={()=>{setOpen(!open)}} />}
      </div>

        <Link to={'/'}>
        <img src={Logo} alt="logo" className='w-20 h-20' />
        </Link>

        <Link to={'/contact'} className='font-nunito h-10 bg-amber-900 w-32 rounded-lg text-white flex justify-center items-center text-[15px] mt-6 cursor-pointer'>
        Contact Us <span className='pl-1'><GoArrowUpRight/></span>
      </Link>
    </section>
    {!open && <div className="flex md:hidden pl-2">
        <div  className='text-[15px] cursor-pointer font-nunito font-bold text-amber-900 '>
              <div>
                <NavLink 
              onClick={()=>{setOpen(true)}} 
              to={'/'}
              style={({isActive})=> ({
                  borderBottom: isActive ? "2px solid brown" : "none"
                  })} 
                className= 'mt-2 pb-0.5 w-fit'>Home</NavLink>
              </div>

                <div className='mt-2'>
                  <NavLink style={({isActive})=> ({
                  borderBottom: isActive ? "2px solid brown" : "none"
                  })}  onClick={()=>{setOpen(true)}} to={'/about'} className='mt-2 pb-0.5   w-fit'>About</NavLink>
                </div>

                <div className='mt-3'>
                  <NavLink style={({isActive}) => ({
                    borderBottom: isActive ? '2px solid brown' : 'none'
                  })}
                  to={'/services'}>
                    Services
                  </NavLink>
                </div>
              
        </div>
    </div>}

    {/* Desktop view Navbar */}

    <section className='pl-4 pr-20 hidden md:flex w-full bg-white justify-between'>

      <Link to={'/'}>
        <img src={Logo} alt="logo" className='w-20 h-20' />
      </Link>

      <div className="hidden md:flex pt-5">
        <ul className='text-[20px] gap-12 flex cursor-pointer font-nunito text-amber-900 '>
            <NavLink to={'/'} style={({isActive})=> ({
                  borderBottom: isActive ? "2px solid brown" : "none"
                  })}  className='mt-2 mb-4  w-fit'>Home</NavLink>
            <NavLink style={({isActive})=> ({
                  borderBottom: isActive ? "2px solid brown" : "none"
                  })}  onClick={()=>{setOpen(true)}} to={'/about'} className='mt-2 mb-4 w-fit'>About</NavLink>
            <NavLink style={({isActive})=> ({
                  borderBottom: isActive ? "2px solid brown" : "none"
                  })}  onClick={()=>{setOpen(true)}} to={'/services'} className='mt-2 mb-4  w-fit'>Services</NavLink>
            
        </ul>
    </div>

    <Link to={'/contact'} className='font-nunito h-10 bg-amber-900 w-32 rounded-lg text-white flex justify-center items-center text-[15px] mt-6 cursor-pointer'>
        Contact Us <span className='pl-1'><GoArrowUpRight/></span>
      </Link>

    </section>
</section>
  )
}

export default Navbar
