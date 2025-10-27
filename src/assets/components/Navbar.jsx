import React from 'react'
import {AArrowDown} from 'lucide-react'
import { Link } from 'react-router-dom'
import { User } from 'lucide-react'
import { ShoppingCart } from 'lucide-react'
import '../../index.css';

function Navbar() {

    const [isOpen, setIsOpen] = React.useState(false);
    // Toggle the dropdown menu
    const handleUser = () => {
      setIsOpen(!isOpen);
    };

  return (
    <header className="container bg-gray-200 shadow-md">
      <>
      <div className='justify-around items-center p-4 mx-auto px-4 md:px-2 bg-cyan-50'>
      <div className="py-4 shadow-md">
        <nav className="container mx-auto px-4 md:px-2 gap-6">
          <div className='container mx-2 flex flex-wrap justify-between items-center'>
          <ul className="container flex flex-wrap justify-around items-center gap-4 list-none relative">
            <li>
              <Link to="/" className="no-underline text-gray-800 hover:text-blue-600">Home</Link>
            </li>
            <li>
              <Link to="/about" className="no-underline text-gray-800 hover:text-blue-600">About</Link>
            </li>
            <li>
              <Link to="/faqs" className="no-underline text-gray-800 hover:text-blue-600">FAQs</Link>
            </li>
            <li>
              <Link to="/contact" className="no-underline text-gray-800 hover:text-blue-600">Contact</Link>
            </li>
            <div className={`relative right-0 top-10 mt-2 py-2 w-40 bg-white rounded-md shadow-lg gap-2 ${isOpen ? " flexflex-col" : "hidden"}`}>
                <li><Link to="/login" className="px-2 py-2 no-underline text-gray-800 hover:text-blue-600"><Link to={"/signup"}></Link>Login/SignUp</Link></li>
            </div>
            <User size={40} className=' rounded cursor-pointer bg-gray-200 p-2 text-black rounded-full hover:bg-gray-200 ' onClick={handleUser} />
          </ul>
          </div>
        </nav>
      </div>
    <nav className='flex justify-between items-center p-4 container mx-auto px-4 md:px-2 bg-cyan-50 shadow-md'>
      <div>
        <Link to={"/"} >
        <img src={"logo.png"} alt="" />
        </Link>
      </div>
       <form className='w-1/2 justify-center items-center flex'>
        <input type="text" className='w-full bg-zinc-100100 p-2 border border-zinc-400 focus:outline-none py-3 px-3 rounded-md' placeholder='Search product' />
        </form>
        <Link to="/cart" className='justify-around items-center'>
        <ShoppingCart size={30} className='cursor-pointer bg-gray-200 px-3 py-2 text-black rounded-full hover:bg-gray-100 justify-around'/>
        </Link>

    </nav>
      </div>
      </>
    </header>
  )
}
// This is a simple Navbar component that uses React and React Router for navigation.
export default Navbar
