import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <div className='mt-16 flex gap-8 md:0   flex-col items-center md:justify-between md:flex-row md:items-start bg-gray-800 p-8 rounded-2xl'>

      <div className='flex flex-col items-center md:items-start  gap-4 text-white'>
        <Link href={'/'} className='flex items-center gap-2 pb-1  '>
       <Image src={"/images/logo.png"} alt='Logo' width={60} height={50}/>
        {/* className='w-6 h-6 md:w-9 md:h-9' */}
        <p className='text-md text-white '>Erum Fatima Store</p>
        </Link>
        <p className='text-sm text-gray-400'>2025 Erum Fatima Store</p>
        <p className='text-sm text-gray-400'>All right Reserved</p>
        <p className='text-sm text-gray-400'>2025 Erum Fatima Store</p>
      </div>

      <div className=' flex flex-col  gap-4 text-sm text-gray-400 items-center md:items-start'>
    <p className='text-sm  text-white'>Links</p>
    <Link href={'/'}>HomePage</Link>
    <Link href={'/'}>Contact</Link>
    <Link href={'/'}>Terms of Service</Link>
    <Link href={'/'}>Privacy policy</Link>
      </div>


         <div className=' flex flex-col  gap-4 text-sm text-gray-400 items-center md:items-start'>
    <p className='text-sm  text-white'>Links</p>
    <Link href={'/'}>All Products</Link>
    <Link href={'/'}>Deals</Link>
    <Link href={'/'}>Terms of Service</Link>
    <Link href={'/'}>Privacy policy</Link>
      </div>

             <div className=' flex flex-col  gap-4 text-sm text-gray-400 items-center md:items-start'>
    <p className='text-sm  text-white'>Order Now</p>
    <Link href={'/'}>Graphic Designing</Link>
    <Link href={'/'}>Webdevelopement</Link>
    <Link href={'/'}>ContactUs</Link>
    <Link href={'/'}>Privacy policy</Link>
      </div>
    </div>
  )
}

export default Footer