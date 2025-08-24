import { shippingFormInput, shippingFormSchema } from '@/Types'
import React from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import { ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'

const ShippingForm = ({SetshippingForm}:{SetshippingForm:(data:shippingFormInput)=>void}) => {
    const {register, handleSubmit , formState: {errors},
} = useForm<shippingFormInput>({
        resolver :zodResolver(shippingFormSchema)
    })

    const router  = useRouter()
    const handleShippingForm:SubmitHandler<shippingFormInput> = (data)=>{
SetshippingForm(data)
router.push('/cart?step=3', {scroll: false})

    }
  return (
   <form className='flex flex-col gap-4' onSubmit={handleSubmit(handleShippingForm)} >
   {/* name */}
    <div className=' flex  flex-col gap-1'>
        <label htmlFor='name' className=' text-xs text-gray-500 font-medium'>Name</label>
        <input
        className='border-b border-gray-300 py-2 outline-none text-sm' type='text' id='name'  placeholder='Top-Up Coder'{...register('name')}/>
        {errors.name && <p className='text-red-500 text-sm'>{errors.name.message}</p>}
         </div>

         {/* Email */}
          <div className=' flex  flex-col gap-1'>
        <label htmlFor='email' className=' text-xs text-gray-500 font-medium'>Email</label>
        <input
        className='border-b border-gray-300 py-2 outline-none text-sm' type='email' id='email'  placeholder='TopUpCoder@gmail.com'{...register('email')}/>
        {errors.email && <p className='text-red-500 text-sm'>{errors.email.message}</p>}
         </div>

         {/* Phone Number */}
             <div className=' flex  flex-col gap-1'>
        <label htmlFor='phone' className=' text-xs text-gray-500 font-medium'>Phone Number</label>
        <input
        className='border-b border-gray-300 py-2 outline-none text-sm' type='number' id='phone'  placeholder='0329-2006842'{...register('phone')}/>
        {errors.phone && <p className='text-red-500 text-sm'>{errors.phone.message}</p>}
         </div>
         {/* Address */}
                     <div className=' flex  flex-col gap-1'>
        <label htmlFor='address' className=' text-xs text-gray-500 font-medium'>Address</label>
        <input
        className='border-b border-gray-300 py-2 outline-none text-sm' type='text' id='address'  placeholder='house No : abc street No : 000, Karachi,Pakistan'{...register('address')}/>
        {errors.address && <p className='text-red-500 text-sm'>{errors.address.message}</p>}
         </div>
         {/* City */}
                     <div className=' flex  flex-col gap-1'>
        <label htmlFor='city' className=' text-xs text-gray-500 font-medium'>city</label>
        <input
        className='border-b border-gray-300 py-2 outline-none text-sm' type='text' id='city'  placeholder='karachi'{...register('city')}/>
        {errors.city && <p className='text-red-500 text-sm'>{errors.city.message}</p>}
         </div>
         {/* Shipper Comment */}
        <div className=' flex  flex-col gap-1'>
        <label htmlFor='ShipperComment' className=' text-xs text-gray-500 font-medium'>Shipper comments</label>
        <textarea className='border-b border-gray-300 py-2 outline-none text-sm' id='ShipperComment' typeof='text' placeholder="Enter your Comments about your order "></textarea>
        
         </div>

<button 
type='submit'
className="w-full bg-gray-800 hover:bg-gray-900 transition-all  duration-300 text-white p-2 rounded-lg  cursor-pointer flex items-center justify-center gap-2">
                    Continue <ArrowRight className=" w-3 h-3"/>
                     </button>
   </form>
  )
}

export default ShippingForm