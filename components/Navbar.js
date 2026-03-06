"use client"
import React from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import Link from 'next/link'
import { useState } from 'react'

const Navbar = () => {
  const { data: session } = useSession()
  const [showdropdown, setshowdropdown] = useState(false)
  return (
    <nav className='bg-black text-white flex justify-between items-center px-8 py-4 '>
      <Link href={"/"} className="logo font-bold text-xl flex items-center justify-center">
        <img width={50} height={50} src="/tea.gif" alt="" />
        <span>GetMeAChai</span></Link>
      {/* <ul className='flex gap-4'>
        <li>Home</li>
        <li>About</li>
        <li>Contact us</li>
        <li>Sign up</li>
        <li>Log in</li>
      </ul> */}
      <div>
        {session && <>
          <button onClick={() => setshowdropdown(!showdropdown)}  id="dropdownDefaultButton" data-dropdown-toggle="dropdown" className="inline-flex cursor-pointer items-center justify-center text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" type="button">
            Welcome {session.user.email.split("@")[0]}
            <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
          </button>

          <div id="dropdown" className={`z-10 ${showdropdown ? "" : "hidden"} bg-neutral-primary-medium border absolute border-default-medium rounded-base shadow-lg w-44`}>
            <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownDefaultButton">
              <li>
                <Link href={"/dashboard"} className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Dashboard</Link>
              </li>
              <li>
                <Link href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Your Page</Link>
              </li>
              <li>
                <Link href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Earnings</Link>
              </li>
              <li>
                <Link href="#" onClick={() => { signOut() }} className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Sign out</Link>
              </li>
            </ul>
          </div>
        </>
        }
        
        {session && <button onClick={() => { signOut() }} className="cursor-pointer mx-4 relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-gray-900 rounded-md group bg-gradient-to-br from-purple-600 to-blue-500 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-300">
          <span className="relative px-4 py-2.5 transition-all duration-75 bg-white rounded-md group-hover:bg-transparent leading-5">
            Log out
          </span></button>}


        {!session && <Link href={"/login"}>
          <button className="cursor-pointer relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-gray-900 rounded-md group bg-gradient-to-br from-purple-600 to-blue-500 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-300">
            <span className="relative px-4 py-2.5 transition-all duration-75 bg-white rounded-md group-hover:bg-transparent leading-5">
              Log in
            </span></button></Link>}
      </div>
    </nav>
  )
}
export default Navbar
