import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Zentric Technologies",
  description: "Contact Zentric Technologies, a leading web development, mobile app development and digital marketing company.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Navbar />
      <Contact />

      <section className="bg-white px-5 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center md:mb-14">
            <h2 className="text-3xl font-bold text-gray-900 md:text-5xl">
              Reach <span className="text-blue-600">Us At</span>
            </h2>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mb-10 md:gap-6">
            <a
              href="mailto:zentrictechnologies@gmail.com"
              className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100 md:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-600">
                <HiOutlineMail className="text-xl text-white" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-500">Email</p>
                <p className="truncate text-base font-semibold text-gray-900 md:text-lg">
                  zentrictechnologies@gmail.com
                </p>
              </div>
            </a>

            <a
              href="tel:+919925990550"
              className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm transition duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100 md:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-600">
                <HiOutlinePhone className="text-xl text-white" />
              </span>
              <div>
                <p className="text-sm font-medium text-gray-500">Phone</p>
                <p className="text-base font-semibold text-gray-900 md:text-lg">
                  +91-9925990550
                </p>
              </div>
            </a>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-center shadow-sm md:p-8">
            <h3 className="mb-2 text-lg font-semibold text-gray-900 md:text-xl">
              Follow Us
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-gray-500 md:text-base">
              Stay connected on social media
            </p>
            <div className="flex justify-center gap-6 text-2xl">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-500 transition hover:scale-110 hover:text-blue-600"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://x.com/zentrictec29692"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-gray-500 transition hover:scale-110 hover:text-blue-600"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.instagram.com/zentrictechnologies/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-gray-500 transition hover:scale-110 hover:text-blue-600"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}