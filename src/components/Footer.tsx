// components/FooterCustom.tsx

import { FaLinkedin, FaTwitter, FaInstagram, FaHeart } from "react-icons/fa";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import Image from "next/image";
import Link from "next/link";


export default function FooterCustom() {
  return (
    <footer className="relative overflow-hidden border-t bg-white px-5 py-12 text-gray-600 md:px-8 md:py-20">
      {/* <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-72 h-72  rounded-full blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full blur-3xl" />
      </div> */}

    <div className="relative mx-auto w-full space-y-12 pt-1 md:space-y-20">

        {/* TOP ROW */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1.2fr_1fr_1fr] md:gap-16">

          {/* Logo + Name */}
         <div className="flex flex-col items-start gap-5 pl-0 md:pl-4">
            <Link href="/">
              <Image
                src="/images/brand/Logo.svg"
                alt="Zentric Technologies"
                width={500}
                height={500}
                className="h-20 w-auto md:h-42"
              />
            </Link>
            
          </div>

          {/* Contact */}
          <div className="ml-0 md:ml-10">
            <h3 className="mb-3 text-lg font-semibold text-gray-900 md:text-xl">
              Contact
            </h3>
            <div className="space-y-3 text-base md:space-y-4 md:text-lg">
              <p className="flex items-center gap-2 transition hover:text-blue-600">
                 <HiOutlineMail className="text-blue-600" /> zentrictechnologies@gmail.com
              </p>
             <a href="tel:+919925990550" className="flex items-center gap-2 transition hover:text-blue-600">
              <HiOutlinePhone className="text-blue-600" /> +91-9925990550
              </a>
             
            </div>
          </div>

          {/* Quick Links */}
          <div className="ml-0 md:ml-10 ">
            <h3 className="mb-3 text-lg font-semibold text-gray-900 md:text-xl">
              Quick Links
            </h3>
            <ul className="mb-8 space-y-3 text-base md:text-lg">
              <li className="cursor-pointer transition hover:translate-x-1 hover:text-blue-600">
                <Link href="/">Home</Link>
                
              </li>
              <li className="cursor-pointer transition hover:translate-x-1 hover:text-blue-600">
                <Link href="/aboutus">About</Link>
              </li>
              <li className="cursor-pointer transition hover:translate-x-1 hover:text-blue-600">
                <Link href="/services">Services</Link>
              </li>
              <li className="cursor-pointer transition hover:translate-x-1 hover:text-blue-600">
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
                {/* SOCIAL */}
        <div className="flex flex-col  gap-3">
          <h3 className="text-lg font-semibold text-gray-900 md:text-xl">
            Social Media
          </h3>
          <div className="flex gap-6 text-xl">
            <a href="https://www.linkedin.com/company/zentric-technologies" target="_blank" rel="noopener noreferrer">       
              <FaLinkedin className="cursor-pointer text-gray-500 transition hover:scale-110 hover:text-blue-600" />
            </a>
            <a href="https://x.com/zentrictec29692" target="_blank" rel="noopener noreferrer">
              <FaTwitter className="cursor-pointer text-gray-500 transition hover:scale-110 hover:text-blue-600" />
            </a>
          
             <a href="https://www.instagram.com/zentrictechnologies/" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="cursor-pointer text-gray-500 transition hover:scale-110 hover:text-blue-600" />
            </a>
            
          </div>
        </div>
          </div>
        


        </div>

      
        {/* BOTTOM BAR */}
        <div className="flex flex-col items-center justify-between border-t border-blue-200/60 pt-6 text-sm text-gray-500 md:flex-row md:text-base">
          <p className="flex items-center gap-2 text-center md:text-left">
            <FaHeart className="text-red-600"/>
            Design & Developed by Zentric Technologies
          </p>
          <p className="mt-2 md:mt-0">
            © {new Date().getFullYear()} All rights reserved
          </p>
        </div>

      </div>
    </footer>
  );
}