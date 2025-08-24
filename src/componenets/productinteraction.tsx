"use client";
import useCartStore from '@/stores/CartStore';
import {  productType } from '@/Types'
import { Minus, Plus, PlusIcon, ShoppingCart } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useState } from 'react'
import { toast } from 'react-toastify';

const Productinteraction = ({product,selectedsize,selectedcolor,}:{product:productType;selectedsize:string;selectedcolor:string}) => {
const router = useRouter()
const pathname = usePathname()
const searchparams = useSearchParams()
const[ quantity, setQuantity] = useState(1)
const {addToCart} = useCartStore()
    const handleTypeChange = (type: string, value: string) => {
const params = new URLSearchParams(searchparams.toString());
        params.set(type, value);
        router.push(`${pathname}?${params.toString()}`,{scroll: false});
    }

    const handlequantityChange = (type:"increase"|"decrease")=>{
        if(type === "increase"){
            setQuantity(prev=> prev+1);
        }else{
            if(quantity > 1){
                setQuantity(prev=> prev-1);
            }
        }
        }
    const handleAddtoCart = () => {
addToCart({
    ...product,
    quantity,
    selectedsize,
    selectedcolor
});
toast.success("Item added to cart successfully!");
    }
  return (
    <div className='flex flex-col gap-4 mt-4'>
        {/* Size */}
        <div className='flex flex-col gap-2 text-xs'>
            <span className='text-gray-500'>Size</span>
            <div className='flex items-center gap-2'>

         {product.sizes.map(size=>(
             <div className={`cursor-pointer border-1 p-[2px]  ${selectedsize === size? "border-gray-600 ":" border-gray-300"}`} key={size}
             onClick={()=>handleTypeChange("size",size)}>
                <div className={`w-6 h-6 text-center flex items-center justify-center ${selectedsize === size ? "bg-black text-white":"bg-white text-black"}  flex items-center justify-center`}>
                    {size.toUpperCase()}
                </div>
            </div>
         ))}
         </div>

        </div>
        {/* Color */}
         <div className='flex flex-col gap-2 text-xs'>
            <span className='text-gray-500'>Color</span>
            <div className='flex items-center gap-2'>

         {product.colors.map(color=>(
             <div className={`cursor-pointer border-1 p-[2px]  ${selectedsize === color? "border-gray-300 ":" border-white"}`} key={color}
             onClick={()=>handleTypeChange("color",color)}>
                <div className={`w-6 h-6  `}
                style={{backgroundColor:color}}/>
                   
                
            </div>
         ))}
         </div>

        </div>
        {/* Quantity */}
        <div className='flex flex-col gap-2 text-sm'>
            <span className='text-gray-500'>Quantity</span>
            <div className='flex items-center gap-2'>
                <button className=' cursor-pointer border-1 border-gray-300 p-1' onClick={()=>handlequantityChange("decrease")}>
                    <Minus className='w-4 h-4'/>
                </button>
<span>{quantity}</span>
                <button className=' cursor-pointer border-1 border-gray-300 p-1' onClick={()=>handlequantityChange("increase")}>
                    <Plus className='w-4 h-4'/>
                </button>
            </div>
        </div>
        {/* Button */}
        <button onClick={handleAddtoCart} className='bg-gray-800 text-white px-4 py-2 rounded-md shadow-lg flex items-center justify-center gap-2 cursor-pointer text-sm font-medium'><PlusIcon className='w-4 h-4'/> Add to cart </button>
        <button className='ring-1 ring-gray-400 shadow-lg text-gray-800 px-4 py-2 rounded-md flex items-center justify-center gap2 text-sm font-medium cursor-pointer'> <ShoppingCart className='w-4 h-4'/> Buy this items </button>
    </div>
  )
}

export default Productinteraction