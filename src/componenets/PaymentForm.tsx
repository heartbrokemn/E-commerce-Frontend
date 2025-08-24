import { PaymentFormInput, PaymentFormSchema, shippingFormInput, shippingFormSchema } from '@/Types'
import React from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, ShoppingCart } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

const PaymentForm = () => {
    const { register, handleSubmit, formState: { errors },
    } = useForm<PaymentFormInput>({
        resolver: zodResolver(PaymentFormSchema)
    })

    const router = useRouter()
    const handlePaymentForm: SubmitHandler<PaymentFormInput> = (data) => {
       
    }
    return (
        <form className='flex flex-col gap-4' onSubmit={handleSubmit(handlePaymentForm)} >
            {/* name on card  */}
            <div className=' flex  flex-col gap-1'>
                <label htmlFor='cardholder' className=' text-xs text-gray-500 font-medium'>Name on Card</label>
                <input
                    className='border-b border-gray-300 py-2 outline-none text-sm' type='text' id='cardholder' placeholder='Top-Up Coder'{...register('cardholder')} />
                {errors.cardholder && <p className='text-red-500 text-sm'>{errors.cardholder.message}</p>}
            </div>

            {/* Card Number */}
            <div className=' flex  flex-col gap-1'>
                <label htmlFor='cardNumber' className=' text-xs text-gray-500 font-medium'>Card Number</label>
                <input
                    className='border-b border-gray-300 py-2 outline-none text-sm' type='text' id='cardNumber' placeholder='123456789'{...register('cardNumber')} />
                {errors.cardNumber && <p className='text-red-500 text-sm'>{errors.cardNumber.message}</p>}
            </div>

            {/*  Expiration Date*/}
            <div className=' flex  flex-col gap-1'>
                <label htmlFor='expirationDate' className=' text-xs text-gray-500 font-medium'>Expiration Date</label>
                <input
                    className='border-b border-gray-300 py-2 outline-none text-sm' type='text' id='expirationDate' placeholder='MM/YY'{...register('expirationDate')} />
                {errors.expirationDate && <p className='text-red-500 text-sm'>{errors.expirationDate.message}</p>}
            </div>
            {/* CVV */}
            <div className=' flex  flex-col gap-1'>
                <label htmlFor='cvv' className=' text-xs text-gray-500 font-medium'>CVV</label>
                <input
                    className='border-b border-gray-300 py-2 outline-none text-sm' type='text' id='CVVNumber' placeholder='54546'{...register('cvv')} />
                {errors.cvv && <p className='text-red-500 text-sm'>{errors.cvv.message}</p>}
            </div>
         
<div className='flex items-center gap-2 mt-4'>
    {/* <Image src={} /> */}

</div>
            <button
                type='submit'
                className="w-full bg-gray-800 hover:bg-gray-900 transition-all  duration-300 text-white p-2 rounded-lg  cursor-pointer flex items-center justify-center gap-2">
                CheckOut <ShoppingCart className=" w-3 h-3" />
            </button>
        </form>
    )
}

export default PaymentForm