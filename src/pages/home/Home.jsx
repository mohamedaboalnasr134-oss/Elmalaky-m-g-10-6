import React from 'react'
import Navbar from '../../component/navbar/Navbar'
import { FaFacebook } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import video from '../../image/video.mp4'



export default function Home() {
  return (
    <>
    <div className="container home  h-screen flex justify-center items-center flex-col space-y-10">
      <video src={video } autoPlay loop className='w-40  rounded-2xl'/>
      <h2 className='text-3xl font-black text-white text-center'>Welcome to<br/> El Malaky Company</h2>
      <div className="icon flex gap-4">
        <a href='https://www.facebook.com/share/1Fm8MZ4U2Q'><FaFacebook className='text-blue-700 text-5xl'/></a>
        <a href='https://wa.me/qr/YKL4YKDOG32HJ1'><IoLogoWhatsapp className='text-green-600 text-5xl'/></a>
      </div>
    </div>
    </>
  )
}
