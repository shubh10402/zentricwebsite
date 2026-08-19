"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

export default function ServicesCTA() {
  return (
    <section className="px-5 pb-16 md:px-8 md:pb-24">
      <motion.div
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-gray-200 bg-white px-5 py-10 text-center shadow-[0_8px_30px_rgba(37,99,235,0.06)] md:px-12 md:py-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={container}
      >
        <motion.h2
          variants={item}
          className="relative text-balance text-3xl font-bold text-gray-900 md:text-5xl"
        >
          Let's Build Something <span className="text-blue-600">Great</span>{" "}
          Together
        </motion.h2>
        <motion.p
          variants={item}
          className="relative mt-3 text-balance text-base text-gray-500 md:text-xl"
        >
          We deliver custom digital solutions that help businesses innovate,
          grow, and succeed in a competitive digital landscape.
        </motion.p>

       

        <motion.div variants={item} className="relative mt-8">
          <Link href="/contact">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
            >
              Get Started
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
