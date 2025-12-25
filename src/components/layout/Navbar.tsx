"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import LoginForm from "../auth/LoginForm";
import SignUpForm from "../auth/SignUpForm";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [authMode, setAuthMode] = useState<null | "login" | "signup">(null);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Tour Packages", href: "/packages" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <>
      <nav className="absolute top-0 left-0 w-full z-50 bg-white/20 backdrop-blur-[2px]">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 py-1 min-[992px]:px-16 lg:px-20">
          <div className="relative w-[133px] flex items-center shrink-0">
            <Image
              src="/assets/images/Layer 1.png"
              alt="Tuscany Logo"
              width={69}
              height={92}
              className="object-contain"
              priority
            />
          </div>

          <div className="hidden min-[992px]:flex items-center gap-6 lg:gap-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-[15px] font-medium transition-colors group shrink-0 ${
                    isActive ? "text-white" : "text-white hover:text-orange-400"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-orange-400"></span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="hidden min-[992px]:flex items-center gap-4 lg:gap-8">
            <div className="flex items-center gap-1 text-white text-[15px] cursor-pointer hover:text-orange-400 transition-colors shrink-0">
              Eng <ChevronDown size={14} />
            </div>
            <button
              onClick={() => setAuthMode("login")}
              className="text-[15px] font-medium transition-colors shrink-0 text-white hover:text-orange-400"
            >
              Login
            </button>
            <button
              onClick={() => setAuthMode("signup")}
              className="bg-orange-500 shrink-0 hover:bg-orange-600 text-white px-6 lg:px-8 py-2.5 rounded-full text-[15px] font-bold transition-all shadow-md active:scale-95"
            >
              Sign Up
            </button>
          </div>

          <div
            className="min-[992px]:hidden text-white cursor-pointer z-[60]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </div>
        </div>

        {isOpen && (
          <div className="fixed inset-0 h-screen w-full bg-black backdrop-blur-xl z-[55] flex flex-col items-center justify-center gap-8 min-[992px]:hidden animate-in fade-in zoom-in duration-300">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-2xl font-semibold transition-all ${
                  pathname === link.href
                    ? "text-orange-400 scale-110"
                    : "text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="flex flex-col gap-6 w-full px-12 mt-4">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setAuthMode("login");
                }}
                className="bg-orange-500 text-white text-center text-xl py-4 rounded-full font-bold shadow-lg"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setAuthMode("signup");
                }}
                className="bg-orange-500 text-white text-center text-xl py-4 rounded-full font-bold shadow-lg"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}
      </nav>

      {authMode === "login" && (
        <LoginForm
          onClose={() => setAuthMode(null)}
          onSwitch={() => setAuthMode("signup")}
        />
      )}
      {authMode === "signup" && (
        <SignUpForm
          onClose={() => setAuthMode(null)}
          onSwitch={() => setAuthMode("login")}
        />
      )}
    </>
  );
};

export default Navbar;
