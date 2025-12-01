"use client";

import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-[1024px] mx-auto px-6 h-[76px] flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <a href="/" className="flex items-center">
            <span className="text-xl font-bold text-black">Sparkle AI</span>
          </a>
        </div>

        {/* Desktop Navigation Items */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#company" className="text-black hover:text-gray-600 text-sm">
            会社概要
          </a>
          <a href="#services" className="text-black hover:text-gray-600 text-sm">
            サービス
          </a>
          <a href="#news" className="text-black hover:text-gray-600 text-sm">
            ニュース
          </a>
          <a href="#careers" className="text-black hover:text-gray-600 text-sm">
            採用情報
          </a>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 text-sm">
            お問い合わせ
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-6 py-4 space-y-4">
            <a
              href="#company"
              className="block text-black hover:text-gray-600 text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              会社概要
            </a>
            <a
              href="#services"
              className="block text-black hover:text-gray-600 text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              サービス
            </a>
            <a
              href="#news"
              className="block text-black hover:text-gray-600 text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              ニュース
            </a>
            <a
              href="#careers"
              className="block text-black hover:text-gray-600 text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              採用情報
            </a>
            <button className="w-full px-6 py-2 bg-black text-white rounded hover:bg-gray-800 text-sm">
              お問い合わせ
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

