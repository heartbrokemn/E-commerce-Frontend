import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Searchbar from './Searchbar'
import { Bell, Home, ShoppingCart } from 'lucide-react'
import ShoppingCarticone from './ShoppingCarticon'

const Navbar = () => {
  return (
    <div className=' flex items-center justify-between border-b border-gray-300'>

        {/* lefft */}
        <Link href={'/'} className='flex items-center gap-2 pb-2  '>
        <Image src={"/images/logo.png"} alt='Logo' width={60} height={50 } 
        />
        {/* className='w-6 h-6 md:w-9 md:h-9' */}
        <p className='hidden md:block text-lg font-medium tracking-wider '>Erum Fatima Store</p>
        </Link>


        {/* Right Side */}

        <div className='flex  items-center gap-6'>
            <Searchbar/>

            <Link href={"/"}>
            <Home className='w-4 h-4 text-gray-700'/>
            </Link>
            <Bell className='w-4 h-4 text-gray-700'/>
           <ShoppingCarticone/>
            <Link href={'/login'}> Sign in</Link>
        </div>
    </div>
  )
}

export default Navbar