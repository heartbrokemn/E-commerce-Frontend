"use client"
 import {
    Footprints,
    Glasses,
    Briefcase,
    Shirt,
    ShoppingBasket,
    Hand,
    Venus
 } from "lucide-react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"


 
const categories = [
    {
        name: "All",
        icon: <ShoppingBasket className="w-4 h-4 "/>,
        slug : "all"
    },
    {
        name: "Clothes",
        icon: <Shirt className="w-4 h-4 "/>,
        slug : "clothes"
    },
    {
        name: "Shoes",
        icon: <Footprints className="w-4 h-4 "/>,
        slug : "shoes"
    },
    {
        name: "Bags",
        icon: <Briefcase className="w-4 h-4 "/>,
        slug : "bags"
    },
    {
        name: "Accessories",
        icon: <Glasses className="w-4 h-4 "/>,
        slug : "accessories"
    },
    {
        name: "Beauty",
        icon: <Hand className="w-4 h-4 "/>,
        slug : "beauty"
    },
    
        

]


const Categories = () => {
    const searchParams  = useSearchParams()
    const router = useRouter()
    const pathname = usePathname()
    // console.log(searchParams);
    const selectedCategory = searchParams.get("category") || "all"
    const handleChange = (value : string | null)=>{

        const params = new URLSearchParams(searchParams)
        params.set("category", value || "all")
  router.push(`${pathname}?${params.toString()}`, { scroll: false })
    }
    
return(
    <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols- xl:grid-cols-8 gap-4 p-2 rounded-lg text-sm bg-gray-100">
        {categories.map(category=>(
            <div className={` flex items-center justify-center gap-2  cursor-pointer px-2 py-1 rounded-md ${category.slug === selectedCategory ? "bg-white" : "text-gray-500"}`}
            key={category.name}
          onClick={()=>handleChange(category.slug)}>
                {category.icon}
                {category.name}
            </div>
        ))}
        
    </div>
)
}
export default Categories