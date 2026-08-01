import type { Metadata } from "next";
import {
  Megaphone,
  Layout,
  Database,
  Search,
  Wrench,
  CheckCircle,
  Smartphone,
} from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ServicesCTA from "@/components/sections/ServicesCTA";
import Technologies from "@/components/sections/Technologies";

export const metadata: Metadata = {
  title: "Services | Zentric Technologies",
  description:
    "Digital marketing, web design & development, CMS, SEO, and maintenance services from Zentric Technologies.",
};

const services = [
  {
    title: "Web Development & Design",
    description:
      "Build modern, fast, and responsive websites that help your business grow, engage visitors, and convert them into customers.",
    icon: Layout,
    features: [
      "Modern UI/UX design",
      "Responsive front-end development",
      "Fast & Scalable Web Applications",
      "SEO-Friendly Optimization",
    ],
  },
  {
    title: "Application Development",
    description:
      "Create fast, intuitive, and scalable mobile applications that deliver a seamless experience on every device.",
    icon: Smartphone,
    features: [
      "Native & Cross-Platform Apps",
      "High-Performance Development",
      "Secure & Scalable Backend",
      "Modern UI/UX Design",
    ],
  },
  {
    title: "Digital Marketing",
    description:
      "Grow your brand with data-driven digital marketing strategies that increase visibility, generate quality leads, and drive measurable business growth.",
    icon: Megaphone,
    features: [
      "Search Engine Optimization (SEO)",
      "Pay-Per-Click Advertising (PPC)",
      "Social Media Marketing",
      "Content Marketing",
    ],
  },
  {
    title: "CMS Solutions",
    description:
      "Manage your website with a flexible and easy-to-use content management system, built for performance, security, and future growth.",
    icon: Database,
    features: [
      "WordPress Development",
      "Easy Content Management",
      "Customized Solutions",
      "Ongoing Support & Updates",
    ],
  },
  {
    title: "Search Engine Optimization ",
    description:
      "Improve your website's visibility on search engines with proven SEO strategies that drive organic traffic, quality leads, and long-term business growth.",
    icon: Search,
    features: [
      "Keyword Research & Strategy",
      "On-Page SEO Optimization",
      "SEO Content Optimization",
      "Technical SEO Audits",
    ],
  },
  {
    title: "Website Maintenance & Support",
    description:
      "Keep your website secure, up-to-date, and performing at its best with reliable maintenance and ongoing technical support.",
    icon: Wrench,
    features: [
      "Regular Website Updates",
      "Security Monitoring & Protection",
      "Bug Fixes & Enhancements",
      "Website Backup & Recovery",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Navbar />

      {/* Page hero */}
      <section className="px-8 pt-16 pb-10 text-center md:pt-20 md:pb-12">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-600">
            What We Offer
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Services That Help You{" "}
            <span className="text-blue-600">Grow Online</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 md:text-xl">
            From marketing to maintenance — we provide end-to-end digital
            solutions tailored to your business goals.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="mx-auto max-w-6xl px-8 pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-7 transition hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={24} />
                </div>

                <h2 className="text-xl font-bold text-gray-900">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-gray-100 pt-5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-gray-600"
                    >
                      <CheckCircle
                        size={16}
                        className="mt-0.5 shrink-0 text-blue-600"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <Technologies />
      <ServicesCTA />
      <Footer />
    </main>
  );
}
