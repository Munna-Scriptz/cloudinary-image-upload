import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/common/Navbar'
import ResNavbar from '../components/common/ResNavbar'
import Footer from '../components/common/Footer'

const DefaultLayout = () => {
    return (
        <>
            <Navbar />
            <ResNavbar />
            <Outlet />
            <Footer />
        </>
    )
}

export default DefaultLayout