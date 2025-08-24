import ProductList from '@/componenets/ProductList'
import React from 'react'

const ProductPage = async ({searchParams }:{searchParams:Promise<{category:string}>}) => {
  const  category  = (await searchParams).category;
  return (
    <div>
        <ProductList category={category} params='homePage'/>
    </div>
  )
}

export default ProductPage