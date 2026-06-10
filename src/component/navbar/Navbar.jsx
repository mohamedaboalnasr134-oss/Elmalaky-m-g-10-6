import React from 'react'
import { Link } from 'react-router-dom'
import imge from '../../image/malaky.png'

export default function Navbar() {
    return (
        <>
            <nav className='flex justify-between items-center bg-gray-800 p-5 fixed top-0 w-full'>
                <div className="nav-logo">
                    <Link to="/home">
                    <img src={imge} className="w-12 h-12 ml-5 object-cover rounded-full" alt="logo"/>
                    </Link>
                </div>
                <div className="nav-link">
                    <ul className='text-white flex space-x-10'>
                        <li>
                            <Link to="/home" className='font-bold'>Home</Link>
                        </li>
                        <li>
                            <Link to="/about" className='font-bold'>About</Link>
                        </li>
                        <li>
                            <Link to="/contest" className='font-bold'>Content</Link>
                        </li>
                    </ul>
                </div>
                <div className="nav-link ">

                </div>
            </nav>
        </>
    )
}
