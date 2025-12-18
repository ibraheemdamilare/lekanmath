import React from 'react'

const Areas = ({icon, header, body}) => {
  return (
    <>
      <div className='flex justify-center pb-6'>
        <div className='text-7xl md:text-9xl text-amber-900'>
        {icon }
      </div>
         </div>
      
          <div>
            <h1 className='font-nunito font-bold text-amber-900 text-xl pb-4 text-center '>
          {header}
        </h1>
        <p className='font-nunito pb-6 text-md w-[90%] mx-auto' >
          {body}
        </p>
          </div>
    </>
  )
}

export default Areas
