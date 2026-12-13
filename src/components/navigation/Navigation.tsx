'use client'

import { MenuList } from "@/lib/menu-list"
// import { LoginList } from "@/lib/menu-list"
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="relative flex items-center justify-between sm:h-10 md:justify-center py-6 px-4 mt-2">
  <div className="flex items-center flex-1 md:absolute md:inset-y-0 md:left-0">
    <div className="flex items-center justify-between w-full md:w-auto">
      <a href="/" aria-label="Home">
        <img
          src="https://www.svgrepo.com/show/491978/gas-costs.svg"
          height={40}
          width={40}
        />
      </a>
      <div className="-mr-2 flex items-center md:hidden">
        <button
          type="button"
          id="main-menu"
          aria-label="Main menu"
          aria-haspopup="true"
          className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 focus:text-gray-500 transition duration-150 ease-in-out"
        >
          <svg
            stroke="currentColor"
            fill="none"
            viewBox="0 0 24 24"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
  <div className="hidden md:flex md:space-x-10">
    {/* <a
      href="/product"
      className="font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
    >
      Product
    </a>
    <a
      href="#pricing"
      className="font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
    >
      About Us
    </a>
    <a
      href="/contact"
      className="font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
    >
      Contact
    </a>
    <a
      href="/users"
      className="font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
    >
      User
    </a> */}
    {
      MenuList.map(({url, name}) =>(
        <a
          href={url}
          className= {pathname === url ? 'font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out'
             : 'font-medium text-gray-500 hover:text-red-500 transition duration-150 ease-in-out'}
        >
         {name}
        </a>
      ))
    }
    
  </div>
  <div className="hidden md:absolute md:flex md:items-center md:justify-end md:inset-y-0 md:right-0">
    <span className="inline-flex">
      <a
        href="/login"
        className="inline-flex items-center px-4 py-2 border border-transparent text-base leading-6 font-medium text-blue-600 hover:text-blue-500 focus:outline-none transition duration-150 ease-in-out"
      >
        Login
      </a>
    </span>
    <span className="inline-flex rounded-md shadow ml-2">
      <a
        href="/register"
        className="inline-flex items-center px-4 py-2 border border-transparent text-base leading-6 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-500 focus:outline-none focus:border-blue-700 transition duration-150 ease-in-out"
      >
        Register
      </a>
    </span>


  </div>
</nav>

  )
}