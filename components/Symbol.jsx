import React from 'react'

const Symbol = ({icon,text}) => {
  return (
    <div className='pb-6'>
      <div className='text-5xl flex justify-center  text-amber-900'>
        {icon}
      </div>
      <p className='font-nunito text-amber-900 text-md w-[90%] mx-auto'>
        {text}
      </p>
    </div>
  )
}

export default Symbol
