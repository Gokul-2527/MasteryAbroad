"use client";
import React, { useState, useEffect } from "react";
import { X, Mail, MapPin, Phone, ArrowRight, ArrowUp } from "lucide-react"; // Added ArrowUp
import { FaFacebook } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { LiaLinkedin } from "react-icons/lia";

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  // Check scroll position to show/hide button
  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.pageYOffset > 400) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 400) {
        setShowScroll(false);
      }
    };

    window.addEventListener("scroll", checkScrollTop);
    return () => window.removeEventListener("scroll", checkScrollTop);
  }, [showScroll]);

  // Smooth scroll function
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const countries = [
    "Australia",
    "Canada",
    "Europe",
    "Ireland",
    "Malaysia",
    "New Zealand",
    "Singapore",
    "UAE - Dubai",
    "UK",
    "USA",
  ];

  const quickLinks = [
    { name: "About us", href: "#" },
    { name: "Our Courses", href: "#" },
    { name: "Contact Us", href: "#" },
  ];

  const socialLinks = [
    {
      icon: <FaFacebook className="w-5 h-5" />,
      href: "#",
      color: "hover:bg-blue-600",
    },
    {
      icon: <BsInstagram className="w-5 h-5" />,
      href: "#",
      color: "hover:bg-pink-600",
    },
    {
      icon: <LiaLinkedin className="w-5 h-5" />,
      href: "#",
      color: "hover:bg-blue-700",
    },
    { icon: <X className="w-5 h-5" />, href: "#", color: "hover:bg-black" },
  ];

  return (
    <footer className="primary-bg text-white pt-20 pb-10 relative overflow-hidden">
      {/* --- Floating Scroll to Top Button --- */}
      <button
        onClick={scrollTop}
        className={`fixed bottom-8 right-8 z-50 p-3 rounded-full bg-blue-500 text-white shadow-2xl transition-all duration-500 hover:bg-blue-600 hover:-translate-y-2 ${
          showScroll
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-6 h-6 animate-bounce" />
      </button>

      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand & Socials */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black tracking-tighter italic">
              MASTERY<span className="text-blue-400">ABROAD</span>
            </h2>
            <p className="text-blue-100/60 text-sm leading-relaxed">
              Your trusted partner in international education. We guide you
              through every step of your journey to study abroad.
            </p>
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
                Follow us on :
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300 ${social.color} hover:scale-110`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Countries */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block">
              Countries
            </h3>
            <div className="grid grid-cols-2 gap-y-3 gap-x-4">
              {countries.map((country) => (
                <a
                  key={country}
                  href="#"
                  className="text-blue-100/60 hover:text-blue-400 text-sm transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  {country}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-blue-100/60 hover:text-white flex items-center gap-2 transition-all group"
                  >
                    <ArrowRight className="w-4 h-4 text-blue-500 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block">
              Contact Us Now
            </h3>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                <p className="text-blue-100/60 text-sm leading-snug">
                  106A, Second Floor
                  <br />
                  Sengupta Street, Ramnagar
                  <br />
                  Ganthipuram, Coimbatore-641009
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <div className="text-blue-100/60 text-sm font-medium">
                  <p>+91 9345108970</p>
                  <p>+33 744920475</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <div className="text-blue-100/60 text-[11px] break-all">
                  <a
                    href="mailto:info@masteryabroad.in?subject=Enquiry&body=Hello, I want to know more about your services."
                    className="hover:text-blue-400 text-sm cursor-pointer"
                  >
                    info@masteryabroad.in
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 border-t border-white/5 text-center">
          <p className="gold-text text-xs tracking-wide">
            © {new Date().getFullYear()} Mastery Abroad. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
