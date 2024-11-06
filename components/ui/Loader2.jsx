import React from 'react'
import LoaderGif from 'assets/loaders/Black-Loader.gif'
import Image from 'next/image'


const Loader2 = () => (
  <div className='flex justify-center items-start mt-4'>
    <Image 
      src={LoaderGif} 
      alt='Loading...' 
      width={50} 
      height={50}
      className="filter brightness-0"
    />
  </div>
)

export default Loader2
