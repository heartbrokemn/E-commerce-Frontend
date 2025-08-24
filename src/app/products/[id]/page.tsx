import Productinteraction from '@/componenets/productinteraction'
import { productType } from '@/Types'
import Image from 'next/image'
import React from 'react'

// TEMPORARY DATA
const product :productType = 
      {
    id: 1,
    name: "Adidas CoreFit T-Shirt",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 39.9,
    sizes: ["s", "m", "l", "xl", "xxl"],
    colors: ["gray", "purple", "green"],
    images: {
      gray: "/images/pro1.jpeg",
      purple: "/products/1p.png",
      green: "/products/1gr.png",}
    }
 
    // dynamic title name 
    export const generateMetadata = async ({params}:{params:Promise<{id:string}>}) => {
// get the product id from db
// Temporary data
return{
  title: product.name,
  description: product.shortDescription
}
    }
  
const ProductPage = async ( {params, searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{color:string; size:string}>}) => {
const {size,color}= await searchParams;
    const selectedSize = (size || product.sizes[0] as string)
    const selectedColor = (color || product.colors[0] as string)
    return (
    <div className=' flex flex-col gap-4  lg:flex-row md:gap-12  mt-12'>
        {/* Image */}
        <div className=' w-full lg:w-5/12 relative aspect-[2/3] '>
<Image src={product.images[selectedColor]} alt={product.name} fill className='object-contain rounded-md'/>
        </div>
        {/* Details */}
        <div className=' w-full lg:w-7/12 flex flex-col gap-4'>
        <h1 className='text-2xl font-medium'>{product.name}</h1>
        <p className='text-gray-500'>{product.description}</p>
        <h2 className='text-2xl font-semibold'>Rs:{product.price.toFixed(2)}</h2>
      <Productinteraction product={product} selectedsize = {selectedSize} selectedcolor={selectedColor} />
        {/* CardInfo */}
            <span  className='text-gray-500 text-sm'>Payment Method</span>
        <div className=' flex items-center text-sm  rounded-2xl gap-2 '>
        <select className='bg-white border-1 text-black py-2 px-4 rounded-md shadow-xl'>
            <option className='text-xs' value="">Cash On delivery</option>
            <option value="">Bank Transfer</option>
        </select>
            
        </div>

        </div>
    </div>
  )
}

export default ProductPage