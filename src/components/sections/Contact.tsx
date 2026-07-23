"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Clock } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    // Capture the form element before awaiting — React nullifies
    // e.currentTarget after the async boundary.
    const form = e.currentTarget;
    const formData = new FormData(form);

    const response = await fetch("https://formspree.io/f/mbdqndwk", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
    }
  }

  const fieldClass =
    "w-full p-3 rounded-lg bg-white border border-gray-300 text-black placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition";

  return (
    <section id="contact" className="py-24 px-8">
      <div className="text-center mb-9 ">
        <h1 className="text-blue-600 font-bold text-2xl md:text-4xl uppercase tracking-wider mb-3">
          Get In Touch
        </h1>
      </div>

      <AnimatePresence mode="wait">
        {status === "success" ? (
          /* ---------- Thank-you card shown after a successful send ---------- */
          <motion.div
            key="thank-you"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="max-w-xl mx-auto text-center bg-gray-50 border border-gray-200 rounded-2xl p-10 shadow-sm hover:shadow-lg hover:shadow-blue-100 transition duration-300"
          >
            {/* Animated success check */}
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
              className="mx-auto w-20 h-20 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-6"
            >
              <CheckCircle2 size={44} />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="text-2xl md:text-3xl font-bold text-gray-800"
            >
              Thank You for Reaching Out!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="text-gray-600 mt-3 leading-relaxed"
            >
              Your message has been sent successfully. Our team will get back to
              you shortly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-4 py-2 text-blue-600 font-semibold"
            >
              <Clock size={18} />
              We&apos;ll reach you within 24 hours
            </motion.div>

          </motion.div>
        ) : (
          /* ---------------------------- Contact form ---------------------------- */
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="max-w-xl mx-auto space-y-4 bg-gray-50 border border-gray-200 rounded-2xl p-7 shadow-sm hover:shadow-lg hover:shadow-blue-100 transition duration-300 "
          >
            <h2 className="text-2xl md:text-2xl font-semibold text-gray-800 text-center">
              Let’s Work Together
            </h2>
            <p className="text-gray-600 mt-1 max-w-xl mx-auto text-center">
              Have a project in mind? Fill the form and we'll get back to you.
            </p>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className={fieldClass}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className={fieldClass}
              required
            />
            <input
              type="text"
              name="service"
              placeholder="Service You Need"
              className={fieldClass}
              required
            />

            <textarea
              name="message"
              placeholder="Describe Your Project"
              rows={4}
              className={fieldClass}
              required
            />

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-blue-600 hover:bg-white hover:text-blue-600 border border-blue-600 disabled:opacity-70 text-white transition p-3 rounded-lg font-semibold shadow-md shadow-blue-200"
            >
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>

            {status === "error" && (
              <p className="text-red-500 text-center">
                ❌ Something went wrong. Try again.
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
}