// src/components/Navbar.tsx

import { useState, useEffect } from "react";
import { Twitter, Dribbble, Instagram, Menu, X, Moon, Sun } from "lucide-react";

const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false);

  // ✅ DARK MODE STATE
  const [dark, setDark] = useState(false);


  // ✅ APPLY DARK CLASS
  useEffect(() => {

    if (dark) {

      document.documentElement.classList.add("dark");

    } else {

      document.documentElement.classList.remove("dark");

    }

  }, [dark]);


  const links = [
    "Home",
    "Services",
    "About",
    "Portfolio",
    "Process",
    "Pricing",
    "Contact",
  ];

  const toggleMenu = () => setIsOpen(!isOpen);


  return (

    <nav className="fixed top-0 w-full bg-white dark:bg-black border-b border-[#E5E5E5] dark:border-gray-800 z-[100]">

      <div className="max-w-7xl mx-auto flex items-center justify-between h-20 px-6 md:px-12">

        {/* Logo */}

        <div className="text-2xl md:text-3xl font-bold tracking-tight text-black dark:text-white">

          Digital Designer

        </div>


        {/* Desktop Links */}

        <div className="hidden md:flex gap-8 items-center">

          {links.map((link) => (

            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`text-sm font-medium transition-colors duration-200 ${
                link === "Home"
                  ? "text-[#6366F1]"
                  : "text-black dark:text-white hover:text-[#6366F1]"
              }`}
            >

              {link}

            </a>

          ))}


          {/* SOCIAL ICONS */}

          <div className="flex gap-3 ml-6">

            {[Twitter, Dribbble, Instagram].map((Icon, idx) => (

              <button
                key={idx}
                className="w-10 h-10 border-2 border-black dark:border-white rounded-lg flex items-center justify-center transition-all duration-200 hover:bg-black dark:hover:bg-white group"
              >

                <Icon
                  className="text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-200"
                  size={18}
                />

              </button>

            ))}

          </div>


          {/* ✅ DARK MODE BUTTON */}

          <button
            onClick={() => setDark(!dark)}
            className="ml-4 w-10 h-10 border-2 border-black dark:border-white rounded-lg flex items-center justify-center hover:bg-black dark:hover:bg-white group transition"
          >

            {dark ? (

              <Sun className="text-white dark:text-black group-hover:text-black dark:group-hover:text-white" size={18} />

            ) : (

              <Moon className="text-black dark:text-white group-hover:text-white dark:group-hover:text-black" size={18} />

            )}

          </button>


        </div>



        {/* Mobile Hamburger */}

        <div className="md:hidden flex items-center gap-3">


          {/* DARK BUTTON MOBILE */}

          <button
            onClick={() => setDark(!dark)}
            className="w-10 h-10 border-2 border-black dark:border-white rounded-lg flex items-center justify-center"
          >

            {dark ? (

              <Sun className="text-black dark:text-white" size={18} />

            ) : (

              <Moon className="text-black dark:text-white" size={18} />

            )}

          </button>


          <button onClick={toggleMenu}>

            {isOpen ? (

              <X size={28} className="text-black dark:text-white"/>

            ) : (

              <Menu size={28} className="text-black dark:text-white"/>

            )}

          </button>


        </div>


      </div>



      {/* Mobile Menu */}

      {isOpen && (

        <div className="md:hidden bg-white dark:bg-black border-t border-[#E5E5E5] dark:border-gray-800 px-6 py-4 flex flex-col gap-4">

          {links.map((link) => (

            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-base font-medium text-black dark:text-white hover:text-[#6366F1]"
              onClick={() => setIsOpen(false)}
            >

              {link}

            </a>

          ))}


          <div className="flex gap-4 mt-2">

            {[Twitter, Dribbble, Instagram].map((Icon, idx) => (

              <button
                key={idx}
                className="w-10 h-10 border-2 border-black dark:border-white rounded-lg flex items-center justify-center hover:bg-black dark:hover:bg-white transition-colors duration-200 group"
              >

                <Icon
                  className="text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-200"
                  size={18}
                />

              </button>

            ))}

          </div>

        </div>

      )}

    </nav>

  );

};

export default Navbar;
