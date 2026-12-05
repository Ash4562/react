import  { useState } from 'react'
import { FaShoppingCart } from "react-icons/fa";


const Header = () => {


  const [count, setCount] = useState("Ashish");
  // console.log("count", count);


  return (
    <div className="flex bg-gray-300 justify-evenly justify-items-end mb-4 h-40 items-center">
<div className='flex items-center'>
      <FaShoppingCart className='text-2xl mr-2' />
      <span className='text-lg'>{count}</span>
      </div>
      {/* <h1> */}
 {/* {count}</h1> */}
     <div className="text-center gap-5"></div>
       <button className='bg-blue-500 text-white px-4 py-2 rounded w-28' onClick={() => setCount(count + 1)}>
        + 1
      </button>
      
      <button className='bg-blue-500 text-white px-4 py-2 rounded w-28' 
      onClick={() => setCount(count - 1)}>
        - 1
      </button>

      <button  onClick={() => setCount("Amit")}> name change Amit</button>

      

    </div>
  )
}

export default Header