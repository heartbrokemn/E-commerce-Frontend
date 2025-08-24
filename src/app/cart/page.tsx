'use client';

import PaymentForm from "@/componenets/PaymentForm";
import ShippingForm from "@/componenets/ShippingForm";
import useCartStore from "@/stores/CartStore";
import {  CartItemsType, shippingFormInput } from "@/Types";
import { ArrowRight, Trash, Trash2 } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";


const  steps = [ 
     {
        id:1,
        title: 'Shopping Cart',
     },
         {
        id:2,
        title: 'Shipping Address',
     },
         {
        id:3,
        title: 'Payment Method',
     }
]

// //TEMPORARY CODE


const CartPage = () => {

     const  searchparams = useSearchParams();
     const router = useRouter()
     const [shippingform, SetshippingForm] =useState<shippingFormInput>()

       const activestep =  parseInt(searchparams.get("step") || "1")

       const {cart , removefromcart}=useCartStore()
  return (
    <div className="flex flex-col gap-8  items-center justify-center mt-12">
        {/* TITLE  */}

        <h1 className="  text-2xl font-medium ">Your Shopping Cart </h1>
        {/* steps */}
        <div className=" flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            {steps.map((steps=>(
                <div
                 className={`flex items-center gap-2 border-b-2 pb-4 ${
                    steps.id === activestep ?" border-gray-800":"border-gray-300"
                    }`}  
                    key={steps.id}
                    > 
                <div className={`  w-6 h-6  rounded-full text-white p-4 flex items-center justify-center ${steps.id === activestep ?  " bg-gray-800":" bg-gray-400"}`}>{steps.id}</div>
                  <p className={` text-sm font-medium ${steps.id === activestep ?  " text-gray-800":" text-gray-400"}`}> {steps.title}</p> 
                    </div>
            )))} </div>

             {/* step & detal  */}
             <div className="w-full flex flex-col lg:flex-row  gap-16"> 
                {/* STEPS */}
                 <div className=" w-full lg:w-7/12 shadow-lg  border-1 border-gray-200 p-8 rounded-lg flex flex-col gap-8">
            {activestep ===1 ? (
                cart.map((item: CartItemsType[number])=>(
                    // single cart item
                    <div  className="flex items-center justify-between" key={item.id+item.selectedcolor  +item.selectedsize}>
                        {/* image and detal  */}
                        <div className=" flex gap-8">
                            {/* image */}
                            <div className="relative w-32 h-32 bg-gray-50 rounded-lg overflow-hidden">
                                <Image src={item.images[item.selectedcolor] } alt={item.name} fill  className="object-contain"/>
                            </div>
                             {/* items detal  */}
                             <div className=" flex flex-col justify-between"> 
                                <div className=" flex flex-col gap-2">
                                    <p className=" text-sm font-medium">{item.name}</p>
                                    <p className=" text-sm text-gray-500">Quantity:{""}{item.quantity}</p>
                                    <p className=" text-sm text-gray-500">Size:{""}{item.selectedsize}</p>
                                    <p className="text-sm text-gray-500">color:{""}{item.selectedcolor}</p>
                                    
                                </div>
                              <p className=" font-medium">Rs:{item.price.toFixed(2)}</p>
                             </div>
                        </div>
                        {/* deletebutton  */}
                        <button onClick={()=>removefromcart(item)} className=" w-5 h-5 rounded-full bg-red-200 hover:bg-red-300 transition-all  duration-300 text-red-600 flex justify-center items-center  cursor-pointer ">
                            <Trash2 className="w-3 h-3"/>
                        </button>
                    </div>
                ))
            ):activestep ==2? (<ShippingForm SetshippingForm={SetshippingForm}/>)
             : activestep===3 && shippingform? (<PaymentForm/>):(  <p className=" text-sm text-gray-500">please fill shipping form</p>)}
                 </div>
``
                   {/* DETALS */}
                   <div className=" w-full lg:w-5/12 shadow-lg  border-1 border-gray-200 p-8 rounded-lg flex flex-col gap-8 h-max">
                   <h2 className="  font-semibold "> Cart Details</h2>
                   <div className="flex flex-col gap-4">
                    <div className=" flex justify-between">
                        <p className="text-sm text-gray-500">Subtotal</p>

                        <p className=" text-sm  font-medium ">Rs:{cart.reduce((acc,item)=>acc+item.price*item.quantity,0).toFixed(2)}</p>
                    </div>

                      <div className=" flex justify-between">
                        <p className="text-sm text-gray-500">Discount(10%)</p>

                        <p className=" text-sm  font-medium ">10</p>
                    </div>

                    <div className=" flex justify-between">
                        <p className="text-sm text-gray-500">Shipping Fee</p>

                        <p className=" text-sm  font-medium ">Rs:250</p>
                    </div>
                    <hr className=" border-gray-300" />
                    <div className=" flex justify-between">
                        <p className=" text-gray-800 font-semibold">Total Amount</p>

                        <p className="   font-medium ">Rs:{cart.reduce((acc,item)=>acc+item.price*item.quantity+250,0).toFixed(2)}</p>
                    </div>



                   </div>
                  {activestep ===1 && <button onClick={()=>router.push("/cart?step=2",{scroll:false})} className="w-full bg-gray-800 hover:bg-gray-900 transition-all  duration-300 text-white p-2 rounded-lg  cursor-pointer flex items-center justify-center gap-2">
                    Continue <ArrowRight className=" w-3 h-3"/>
                     </button>}
                   </div>
             </div>
    </div>
  )
}

export default CartPage