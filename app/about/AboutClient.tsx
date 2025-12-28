"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

/* ================= DARK MODE ================= */
function DarkToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="fixed z-50 top-6 right-6 bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full shadow-lg"
    >
      {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}

/* ================= COUNTER ================= */
function Counter({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setCount(i);
      if (i >= value) clearInterval(timer);
    }, 15);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}+</span>;
}

export default function AboutClient() {
  const [team, setTeam] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/team")
      .then(res => res.json())
      .then(data => setTeam(data));
  }, []);

  return (
    <div className="bg-white dark:bg-black text-gray-800 dark:text-gray-200 transition-colors duration-300">

      <DarkToggle />

      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-r from-black via-gray-900 to-black text-white py-28 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold mb-6"
        >
          About Bin Zaheer E-Commerce
        </motion.h1>
        <p className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
          Bin Zaheer E-Commerce is a customer-focused digital marketplace built
          to deliver reliable, secure and premium online shopping experiences
          across Pakistan.
        </p>
      </section>

      {/* ================= COMPANY INTRO ================= */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-6">Who We Are</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            Founded with the vision to simplify online shopping, Bin Zaheer
            E-Commerce combines modern technology with strong business ethics.
            We believe trust is the foundation of every successful e-commerce
            brand.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Our platform is designed to ensure product authenticity, smooth
            checkout, secure payments and fast delivery — giving customers
            complete confidence in every purchase.
          </p>
        </motion.div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="bg-gray-100 dark:bg-gray-950 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-14">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Trust & Transparency",
                desc: "We maintain honest pricing, clear policies and open communication with our customers."
              },
              {
                title: "Quality Assurance",
                desc: "Every product goes through quality checks to meet customer expectations."
              },
              {
                title: "Customer First",
                desc: "Customer satisfaction is not a goal — it is our responsibility."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg"
              >
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-14">
          How We Work
        </h2>

        <div className="grid md:grid-cols-4 gap-8 text-center">
          {["Product Selection", "Quality Check", "Secure Payment", "Fast Delivery"].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl bg-gray-50 dark:bg-gray-900"
            >
              <h3 className="text-lg font-semibold mb-2">{step}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Optimized process to ensure reliability at every step.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= TEAM ================= */}
      <section className="py-20 px-6 bg-gray-100 dark:bg-gray-950">
        <h2 className="text-4xl font-bold text-center mb-14">Our Leadership</h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {team.map((m, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl text-center"
            >
              <Image
                src={m.image}
                alt={m.name}
                width={300}
                height={300}
                className="rounded-xl mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">{m.name}</h3>
              <p className="text-gray-500">{m.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="bg-black text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          <div><h3 className="text-4xl text-yellow-400"><Counter value={1000} /></h3><p>Happy Customers</p></div>
          <div><h3 className="text-4xl text-yellow-400"><Counter value={500} /></h3><p>Products</p></div>
          <div><h3 className="text-4xl text-yellow-400"><Counter value={24} /></h3><p>Support</p></div>
          <div><h3 className="text-4xl text-yellow-400"><Counter value={100} /></h3><p>Quality Assurance</p></div>
        </div>
      </section>

      {/* ================= CLOSING ================= */}
      <section className="py-20 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">
          Built on Trust. Driven by Excellence.
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          At Bin Zaheer E-Commerce, we are committed to long-term customer
          relationships, continuous improvement and delivering value beyond
          expectations.
        </p>
      </section>

    </div>
  );
}
