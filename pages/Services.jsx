import React from 'react'
import Footer from '../components/Footer'
import Picture1 from '/picture1.jpeg'
import Picture2 from '/picture2.jpeg'
import Picture3 from '/picture3.jpeg'

const Services = () => {
  return (
    <>
    <div className='bg-amber-100 pb-8'>
      <p className='text-amber-900 font-oswald text-4xl text-center pt-10'>Our Services</p>

      <div className='pt-14 md:flex'>
        <div className='flex justify-center md:basis-1/2'>
          <img src={Picture1} alt="picture number 1" className='w-3/4 md:h-[400px]' />
        </div>
        <div className='md:basis-1/2 md:items-center md:flex'>
          <div>
            <p className='font-nunito text-xl font-bold text-amber-900 pt-4 md:text-3xl text-center'>Agricultural Produce Purchase</p>
        <p className='w-[90%] font-nunito text-amber-900 text-center py-6 font-light mx-auto'>
          In our company, we engage in the purchase of high quality farm produce from farmers. We go to the extra mile to ensure we purchase quality products from farmers at a highly competitive price that will ensure we get the best raw materials for our customers while also making sure that the farmers are also making good profit from the sales that made to us. Our utmost priority is obtaining the best quality of cocoa products and the happiness of the farmers.
        </p>
          </div>
        </div>
      </div>

      <hr className='bg-amber-900 h-0.5 mt-4' />


      <div className='pt-14 md:flex md:flex-row-reverse'>
        <div className='flex justify-center md:basis-1/2'>
          <img src={Picture2} alt="picture number 2" className='w-3/4 md:h-[400px]' />
        </div>
        <div className='md:basis-1/2 md:items-center md:flex '>
          <div>
          <p className='font-nunito text-xl font-bold text-amber-900 pt-4 text-center md:text-3xl'>Sale of Farm Produce</p>
        <p className='w-[90%] font-nunito text-amber-900 text-center py-6 font-light mx-auto'>
          At lekanMath Nigeria Enterprise, we also engage in the sales of high quality farm produce including cocoa beans which is used as raw materials in various industries within Nigeria and beyond. Our products are reknowned to be of the highest quality that you can find in the market with a very reasonable pricing compared to what is obtainable elsewhere in the market. Our team of professionals are working tirelessly to ensure that quality farm produce are available to our partners and customers all year round without compromising in the quality of our products.
        </p>
        </div>
        </div>
      </div>

      <hr className='bg-amber-900 h-0.5 mt-4' />


      <div className='pt-14 md:flex'>
        <div className='flex justify-center  md:basis-1/2'>
          <img src={Picture3} alt="picture number 3" className='w-3/4 h-96 md:h-[400px]' />
        </div>
        <div className='md:basis-1/2 md:items-center md:flex'>
          <div>
          <p className='font-nunito text-xl font-bold text-amber-900 pt-4 text-center md:text-3xl'>Processing and Packaging</p>
        <p className='w-[90%] font-nunito text-amber-900 text-center py-6 font-light mx-auto'>
          We have a team of professional that are skilled and knowledgeable in the industrial best practices that is used to preserve the quality of the farm produce that was purchased from the farmers and our suppliers. We also engage in packaging of our purchased farm produce for onward sales and deliveries of these products to our partners and customers. When you do business with us, you can be rest assured that the farm produce from LekanMath Nigeria Enterprise has been well processed using the industry best practices and our packaging skillset is world class.
        </p>
        </div>
        </div>
      </div>

    </div>
    <Footer />
    </>

  )
}

export default Services
