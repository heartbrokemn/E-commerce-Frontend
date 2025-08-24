import ProductList from '@/componenets/ProductList'
import Image from 'next/image'
import React from 'react'

const HomePage = async ({searchParams }:{searchParams:Promise<{category:string}>}) => {
  const  category  = (await searchParams).category;
  return (
    <div className=''>

      <div className='relative aspect-[3/1] mb-12'>
        <Image src={'/images/w.jpg'} alt='feature product ' fill/>
      </div>
      <ProductList category={category} params='products'/>
    </div>
  )
}

export default HomePage