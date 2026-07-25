import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";

export default function ContactPage() {
    return (
        <>
        <Navbar />
        <div className="[&_#contact]:pt-10 [&_#contact]:pb-8 [&_#contact_.text-center]:mb-5 [&_#contact_h2]:text-xl [&_#contact_h2]:md:text-3xl ">
          <Contact />
        </div>

        <section className="px-10 pb-20 mt-12 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 ">
              <p className="text-blue-600 font-bold text-2xl md:text-3xl uppercase tracking-wider mb-3">
              Reach {''}
              <span className="text-black"> us at</span> 
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <a
                href="mailto:zentrictechnologies@gmail.com"
                className="flex items-center gap-4 bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:shadow-blue-100 hover:border-blue-200 transition duration-300"
              >
                <span className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
                  <HiOutlineMail className="text-white text-xl" />
                </span>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Email</p>
                  <p className="text-gray-800 font-semibold">zentrictechnologies@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+919925990550"
                className="flex items-center gap-4 bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:shadow-blue-100 hover:border-blue-200 transition duration-300"
              >
                <span className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
                  <HiOutlinePhone className="text-white text-xl" />
                </span>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Phone</p>
                  <p className="text-gray-800 font-semibold">+91-9925990550</p>
                </div>
              </a>
            </div>

            <div className="text-center bg-gray-50 border border-gray-200 rounded-2xl p-8 shadow-sm">
              <h3 className="text-gray-800 font-semibold text-xl mb-2">Follow Us</h3>
              <p className="text-gray-600 mb-6">Stay connected on social media</p>
              <div className="flex justify-center gap-6 text-2xl">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-gray-500 hover:text-blue-600 transition hover:scale-110"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://x.com/zentrictec29692"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="text-gray-500 hover:text-blue-600 transition hover:scale-110"
                >
                  <FaTwitter />
                </a>
                <a
                  href="https://www.instagram.com/zentrictechnologies/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-gray-500 hover:text-blue-600 transition hover:scale-110"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>
        </section>

        <Footer />
    </>
    )
}