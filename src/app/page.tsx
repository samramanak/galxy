"use client";
import React from "react";
import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-black via-purple-900 to-indigo-900 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 bg-purple-700 shadow-lg">
        <h1 className="text-2xl font-bold animate-pulse">Galaxy World</h1>
        <ul className="flex gap-6">
          <li><a href="#home" className="hover:text-yellow-400">Home</a></li>
          <li><a href="#about" className="hover:text-yellow-400">About</a></li>
          <li><a href="#contact" className="hover:text-yellow-400">Contact</a></li>
        </ul>
      </nav>

      {/* Home */}
      <section id="home" className="text-center py-16">
        <h2 className="text-4xl font-extrabold text-purple-400 animate-pulse mb-4">
          Welcome to <span className="text-pink-400">Galaxy World</span>
        </h2>
        <h3 className="text-2xl text-purple-300 mb-6">
          Created by <span className="text-pink-500 font-semibold">Samra Manak</span>
        </h3>

        {/* Two Local Images */}
        <div className="flex justify-center gap-8 flex-wrap">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <Image src="/ga1.jpg" alt="Galaxy 1" width={300} height={200} className="rounded-2xl" />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <Image src="/ga2.jpg" alt="Galaxy 2" width={300} height={200} className="rounded-2xl" />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-purple-950 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-pink-400 mb-4">About the Galaxy</h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-200 leading-relaxed">
          The galaxy is a vast and beautiful universe filled with billions of stars, planets,
          and mysteries waiting to be discovered. Samra Manak explores the wonders of space,
          bringing colors and creativity to the world beyond Earth.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-purple-800 py-16 text-center">
        <h2 className="text-3xl font-bold text-pink-400 mb-4">Contact</h2>
        <p className="text-lg">
          Connect with <span className="font-semibold text-yellow-300">Samra Manak</span> for more space adventures.
        </p>
        <p className="text-lg font-medium text-pink-300 mt-2">📞 </p>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 text-center p-3">
        <p>© 2025 Galaxy World | Designed by Samra Manak</p>
      </footer>
    </main>
  );
}
