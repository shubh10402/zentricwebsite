import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import AboutHero from "@/components/sections/AboutHero";
import Whoweare from "@/components/sections/Whoweare";  
import Mission from "@/components/sections/Mission";
import Technologies from "@/components/sections/Technologies";
import ServicesCTA from "@/components/sections/ServicesCTA";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Zentric Technologies",
  description: "About Zentric Technologies, a leading web development, mobile app development and digital marketing company.",
};

export default function AboutUsPage() {
  return (
    <>
      <Navbar />
      <AboutHero />
      <Whoweare />
      <Mission />
      {/* <Technologies /> */}
      <ServicesCTA />

      <Footer />
    </>
  );
}