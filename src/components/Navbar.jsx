import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";


function Navbar() {

  const [open, setOpen] = useState(false);


  const links = [
    {
      name: "Home",
      path: "home"
    },
    {
      name: "About",
      path: "about"
    },
    {
      name: "Skills",
      path: "skills"
    },
    {
      name: "Experience",
      path: "experience"
    },
    {
      name: "Projects",
      path: "projects"
    },
    {
      name: "Certificates",
      path: "certificates"
    },
    {
      name: "Contact",
      path: "contact"
    }
  ];



  return (

    <nav
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      bg-slate-950/70
      backdrop-blur-xl
      border-b
      border-white/10
      "
    >


      <div
        className="
        max-w-6xl
        mx-auto
        px-6
        py-4
        flex
        justify-between
        items-center
        "
      >



        {/* Logo */}


        <a
          href="#home"
          className="
          text-3xl
          font-bold
          bg-gradient-to-r
          from-cyan-400
          via-blue-500
          to-indigo-500
          bg-clip-text
          text-transparent
          "
        >

          Suryansh

        </a>







        {/* Desktop Menu */}


        <ul
          className="
          hidden
          lg:flex
          items-center
          gap-7
          text-gray-300
          "
        >


          {
            links.map((link)=>(

              <li key={link.path}>


                <a
                  href={`#${link.path}`}
                  className="
                  relative
                  hover:text-cyan-400
                  transition
                  duration-300
                  group
                  "
                >

                  {link.name}


                  <span
                    className="
                    absolute
                    left-0
                    -bottom-2
                    w-0
                    h-[2px]
                    bg-cyan-400
                    group-hover:w-full
                    transition-all
                    duration-300
                    "
                  ></span>


                </a>


              </li>


            ))
          }


        </ul>









        {/* Mobile Menu Button */}


        <button
          onClick={()=>setOpen(!open)}
          className="
          lg:hidden
          text-white
          text-2xl
          "
        >

          {
            open
            ?
            <FaTimes/>
            :
            <FaBars/>
          }


        </button>




      </div>









      {/* Mobile Menu */}



      {
        open && (

          <div
            className="
            lg:hidden
            bg-slate-900/95
            backdrop-blur-xl
            border-t
            border-white/10
            "
          >


            <ul
              className="
              px-6
              py-6
              space-y-5
              "
            >


              {
                links.map((link)=>(


                  <li key={link.path}>


                    <a
                      href={`#${link.path}`}
                      onClick={()=>setOpen(false)}
                      className="
                      block
                      text-gray-300
                      hover:text-cyan-400
                      transition
                      text-lg
                      "
                    >

                      {link.name}


                    </a>


                  </li>


                ))
              }


            </ul>


          </div>


        )
      }




    </nav>

  );
}


export default Navbar;