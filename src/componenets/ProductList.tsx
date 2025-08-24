import { ProductsType, productType } from '@/Types';
import React from 'react'
import Categories from './Categories';
import ProductCard from './ProductCard';
import Link from 'next/link';
import Filter from './Filter';

// Tamporary 

const products:ProductsType  = [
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
      green: "/products/1gr.png",
    },
  },
  {
    id: 2,
    name: "Puma Ultra Warm Zip",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 59.9,
    sizes: ["s", "m", "l", "xl"],
    colors: ["gray", "green","red"],
    images: {
      gray: "/images/pro2.jpeg",
      green: "/products/2gr.png",
    },
  },
    {
    id: 3,
    name: "luxury Ultra Warm Zip",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 59.9,
    sizes: ["s", "m", "l", "xl"],
    colors: ["gray", "green"],
    images: {
      gray: "/images/pro3.jpeg",
      green: "/products/2gr.png",
    },
  },
    {
    id: 4,
    name: "red Ultra Warm Zip",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 59.9,
    sizes: ["s", "m", "l", "xl"],
    colors: ["gray", "green"],
    images: {
      gray: "/images/pro4.jpeg",
      green: "/products/2gr.png",
    },
  },
    {
    id: 5,
    name: "blue Ultra Warm Zip",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 59.9,
    sizes: ["s", "m", "l", "xl"],
    colors: ["gray", "green"],
    images: {
      gray: "/images/pro5.jpeg",
      green: "/products/2gr.png",
    },
  },
    {
    id: 6,
    name: "blue Ultra Warm Zip",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 59.9,
    sizes: ["s", "m", "l", "xl"],
    colors: ["gray", "green"],
    images: {
      gray: "/images/pro6.jpeg",
      green: "/products/2gr.png",
    },
  },
];
const ProductList = ({category,params}:{category:string,params:"homePage"|"products"}) => {
  return (
    <div  className=' w-full'>
        <Categories/>
        {params === "products" &&  <Filter/>}
        <div className='grid gird-cols-1  sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12 p-4 '>
            {products.map(product=>(
                <ProductCard key={product.id}  product={product}/>
            ))}

        </div>
        <Link href={category? `/products/?category= ${category}`: "/products"} className='flex justify-end mt-4  underline text-sm text-gray-700'>View All Products</Link>
    </div>
  )
}

export default ProductList