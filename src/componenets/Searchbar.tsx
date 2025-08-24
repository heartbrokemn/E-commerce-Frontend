import { Search } from 'lucide-react'
import React from 'react'

const Searchbar = () => {
  return (
    <div className=' hidden sm:flex items-center gap-2 rounded-md ring-1  ring-gray-200 px-3 py-2 shadow-md'>
        <Search className='w-4 h-4  text-gray-800' />

        <input id='search' placeholder='Search.....' className='text-sm outline-0' />
    </div>
  )
}

export default Searchbar