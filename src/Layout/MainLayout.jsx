import React from 'react'
import { Outlet } from 'react-router'
import { Navbar } from '../Pages/Shared/Navbar/Navbar'
import { Footer } from '../Pages/Shared/Footer/Footer'

export const MainLayout = () => {
  return (
    <div className='font-urbanist bg-[#EAECED]'>
        <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer>
    </div>
  )
}
