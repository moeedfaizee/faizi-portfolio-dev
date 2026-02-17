import { motion } from "framer-motion";
import {
  Twitter,
  Instagram,
  Dribbble,
  Github,
  Linkedin,
  ArrowUp
} from "lucide-react";

export default function Footer() {

  const scrollTop = () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };


  return (
    <footer className="bg-black text-white relative overflow-hidden mt-20">


      {/* TOP CURVE */}
      <svg
        className="absolute top-0 left-0 w-full h-20 -translate-y-full"
        viewBox="0 0 1440 100"
      >
        <path
          fill="black"
          d="M0,0 C480,100 960,0 1440,100 L1440,0 L0,0 Z"
        />
      </svg>



      <div className="max-w-7xl mx-auto px-6 py-16">


        {/* TOP GRID */}
        <div className="flex flex-col md:flex-row justify-between gap-12">



          {/* LEFT */}
          <div>

            <h2 className="text-3xl font-bold mb-3">
              Faizi.
            </h2>

            <p className="text-gray-400 max-w-sm leading-relaxed">
              Frontend Developer creating modern, responsive and
              high-performance websites using React and Tailwind.
            </p>

          </div>



          {/* CENTER LINKS */}
          <div>

            <h3 className="font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              {["Home","Services","About","Portfolio","Contact"].map(link=>(

                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-300"
                >
                  {link}
                </a>

              ))}

            </div>

          </div>



          {/* RIGHT SOCIAL */}
          <div>

            <h3 className="font-semibold mb-4">
              Follow Me
            </h3>

            <div className="flex gap-4">

              {[Github, Linkedin, Twitter, Instagram, Dribbble].map((Icon,i)=>(

                <motion.div
                  key={i}
                  whileHover={{ y:-5, scale:1.2 }}
                  transition={{ type:"spring", stiffness:300 }}
                  className="bg-gray-900 p-3 rounded-full cursor-pointer hover:bg-white hover:text-black transition"
                >

                  <Icon size={18}/>

                </motion.div>

              ))}

            </div>

          </div>


        </div>



        {/* BOTTOM */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500 text-sm">

          © 2026 Faizi. All rights reserved.

        </div>



      </div>



      {/* SCROLL TO TOP BUTTON */}

      <motion.button

        onClick={scrollTop}

        whileHover={{ scale:1.2 }}

        whileTap={{ scale:0.9 }}

        className="fixed bottom-6 right-6 bg-white text-black p-3 rounded-full shadow-lg hover:shadow-2xl transition z-50"

      >

        <ArrowUp size={18}/>

      </motion.button>



    </footer>
  );

}
