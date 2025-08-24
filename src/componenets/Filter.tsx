"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"

const Filter = () => {
    const searchParams  = useSearchParams()
        const router = useRouter()
        const pathname = usePathname()

        const handleFilter = (value : string )=>{

        const params = new URLSearchParams(searchParams)
        params.set("sort", value)
  router.push(`${pathname}?${params.toString()}`, { scroll: false })
    }
    
  return (
    <div className=" flex items-center justify-end gap-2 text-sm text-gray-500 mt-3">
        <span> Sort By : </span>
        <select name="sort" id="sort"  className="ring-1 ring-gray-300 rounded-md shadow-md px-2 py-1" onChange={(e)=> handleFilter(e.target.value)}>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="price : low to high">Price : low to high</option>
            <option value="price: high to low">Price: high to low</option>
 
        </select>
    </div>
  )
}

export default Filter