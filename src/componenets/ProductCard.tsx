"use client"

import useCartStore from "@/stores/CartStore"
import { productType } from "@/Types"
import { ShoppingCart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { toast } from "react-toastify"

const ProductCard = ({ product }: { product: productType }) => {
  const [productType, setProductType] = useState({
    size:product.sizes[0],
    color: product.colors[0]
    
  })

  const {addToCart} = useCartStore()



  const handleproductType = ({type,value}:{type:"size"|"color",value:string})=>{
    setProductType(prev => ({ ...prev, [type]: value }))
  }

  const handleaddToCart = ()=>{
    addToCart({
      ...product,
      quantity:1,
      selectedsize:productType.size,
      selectedcolor:productType.color
    })
    toast.success("Product added to cart")
  }
  return (
    // Image
    <div className="shadow-lg rounded-lg overflow-hidden">
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-[2/2.5]">
          <Image src={product.images[productType.color]} alt={product.name} fill className="object-cover  hover:scale-110 transition-all duration-300 " />
        </div>
      </Link>


      {/* Product Details */}
      <div className="flex flex-col gap-4 p-4">
        <h1 className="font-medium">{product.name}</h1>
        <p className="text-sm text-gray-500">{product.shortDescription}</p>
        {/* product types  */}
        <div className="flex  items-center gap-4 text-xs">
          {/* Size */}
          <div className=" flex flex-col gap-1">
            <span className="text-gray-500">Size</span>
            <select className="ring ring-gray-300 rounded-md  px-2 py-1" name="size" id="size"
            onChange={e=>handleproductType({type:"size",value:e.target.value})}>{product.sizes.map(size => (<option key={size} value={size}>{size.toUpperCase()}</option>))} </select>

          </div>
          {/* Colors */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Color</span>
            <div className="flex items-center gap-2">
              {product.colors.map(color => (
                <div className={` cursor-pointer border-1  ${productType.color === color?"border-gray-500":"border-gray-200"} rounded-full p-[1.2px]`} key={color} onClick={() => handleproductType({type:"color",value:color})}>
                  <div className="w-[14px] h-[14px]  rounded-full" style={{ backgroundColor: color }} />
                </div>
              ))}
            </div>

          </div>

        </div>
        {/* price and add to cart */}

        <div className=" flex  items-center justify-between">
          <p className="font-medium">{product.price.toFixed(2)}</p>
          <button onClick={handleaddToCart} className=" flex justify-between  gap-3  items-center ring-1 ring-gray-200 shadow-lg rounded-md px-2 py-1 text-sm cursor-pointer hover:text-white hover:bg-black transition-all duration-300">
            <ShoppingCart className="w-4 h-4"/>
            Add to cart</button>
        </div>

      </div>

    </div>
  )
}

export default ProductCard