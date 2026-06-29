'use client';

import type { Metadata } from "next";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import "./globals.css";

function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-blue-600/10 shadow-sm">
      <div className="flex justify-between items-center max-w-6xl mx-auto px-6 md:px-16 h-20">
        <Link href="/" className="text-2xl font-bold tracking-tight text-blue-600">
          Virandhai Compass
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          <Link href="/" className={`text-xs font-bold uppercase tracking-wide ${isActive('/') ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-gray-600 hover:text-blue-600 transition-colors'}`}>
            Home
          </Link>
          <Link href="/about" className={`text-xs font-bold uppercase tracking-wide ${isActive('/about') ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-gray-600 hover:text-blue-600 transition-colors'}`}>
            About
          </Link>
          <Link href="/services" className={`text-xs font-bold uppercase tracking-wide ${isActive('/services') ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-gray-600 hover:text-blue-600 transition-colors'}`}>
            Services
          </Link>
          <Link href="/projects" className={`text-xs font-bold uppercase tracking-wide ${isActive('/projects') ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : 'text-gray-600 hover:text-blue-600 transition-colors'}`}>
            Projects
          </Link>
        </div>

        <Link href="/contact" className="bg-blue-600 text-white px-6 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 transition-all">
          CONTACT US
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="flex flex-col px-6 py-4 space-y-4">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">Home</Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 transition-colors">About</Link>
            <Link href="/services" className="text-gray-700 hover:text-blue-600 transition-colors">Services</Link>
            <Link href="/projects" className="text-gray-700 hover:text-blue-600 transition-colors">Projects</Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}

function Footer() {
  return (
    <footer className="relative bg-blue-50 pt-20 pb-10 border-t border-blue-100">
      <div className="max-w-6xl mx-auto px-6 md:px-16">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">

          {/* Company */}
          <div className="md:col-span-4 space-y-6">
            <Link
              href="/"
              className="text-3xl font-extrabold text-blue-700"
            >
              VIRANDHAI COMPASS
            </Link>

            <p className="text-gray-600 leading-relaxed max-w-sm">
              Engineering excellence for the modern world. We build landmarks
              that define cities and infrastructure that powers future progress.
            </p>

            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white shadow-sm border border-blue-100 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white hover:-translate-y-1 transition-all duration-300"
              >
                f
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white shadow-sm border border-blue-100 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white hover:-translate-y-1 transition-all duration-300"
              >
                𝕏
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white shadow-sm border border-blue-100 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white hover:-translate-y-1 transition-all duration-300"
              >
                in
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2">
            <h6 className="text-blue-700 font-bold tracking-widest uppercase mb-5">
              Company
            </h6>

            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-blue-600 hover:translate-x-1 transition-all inline-block"
                >
                  About Us
                </Link>
              </li>

              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 hover:translate-x-1 transition-all inline-block"
                >
                  Careers
                </a>
              </li>

              <li>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-blue-600 hover:translate-x-1 transition-all inline-block"
                >
                  Services
                </Link>
              </li>

              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-600 hover:translate-x-1 transition-all inline-block"
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-2">
            <h6 className="text-blue-700 font-bold tracking-widest uppercase mb-5">
              Services
            </h6>

            <ul className="space-y-3">
              <li>
                <a
                  href="/services#residential"
                  className="text-gray-600 hover:text-blue-600 hover:translate-x-1 transition-all inline-block"
                >
                  Residential
                </a>
              </li>

              <li>
                <a
                  href="/services#commercial"
                  className="text-gray-600 hover:text-blue-600 hover:translate-x-1 transition-all inline-block"
                >
                  Commercial
                </a>
              </li>

              <li>
                <a
                  href="/services#industrial"
                  className="text-gray-600 hover:text-blue-600 hover:translate-x-1 transition-all inline-block"
                >
                  Industrial
                </a>
              </li>

              <li>
                <Link
                  href="/projects"
                  className="text-gray-600 hover:text-blue-600 hover:translate-x-1 transition-all inline-block"
                >
                  Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 flex -mt-6">
            <div className="bg-white rounded-2xl border border-blue-100 shadow-md p-6 h-full w-full flex flex-col">
              <h6 className="text-blue-700 font-bold tracking-widest uppercase mb-3">
                Newsletter
              </h6>

              <p className="text-gray-600 mb-6 flex-grow">
                Stay updated with our latest engineering innovations,
                infrastructure insights, and project milestones.
              </p>

              <div className="flex items-center gap-2 w-full">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 min-w-0 h-12 px-4 rounded-xl bg-blue-50 border border-blue-100 focus:outline-none focus:border-blue-500 text-gray-700"
                />

                <button
                  className="h-12 w-12 flex-shrink-0 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
                >
                  →
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-blue-100 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-gray-500 text-sm">
            © 2024 Virandhai Compass Engineering & Infrastructure. All rights reserved.
          </p>

          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Terms of Service
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 font-sans overflow-x-hidden">
        <Header />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
