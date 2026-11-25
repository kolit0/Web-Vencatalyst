import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const links = [
    { title: "Inicio", href: "../" },
    { title: "Servicios", href: "../#Servicios" },
    { title: "Productos", href: "../Productos" },
    { title: "Contacto", href: "../#Contacto" },
  ];

  return (
    <nav className="my-auto text-black font-bold">
      <div
        className="size-12 rounded-full px-1 cursor-pointer hover:bg-[#00092C] duration-200 bg-slate-400 grid grid-rows-2 items-center "
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <motion.span
            transition={{ duration: 0.3, ease: "easeInOut" }}
            animate={{ rotate: -45 }}
            className="h-[0.1rem] bg-[#AE0F26] w-10 -mb-6  rounded-md"
          />
        ) : (
          <motion.span
            transition={{
              duration: 0.2,
              ease: "easeInOut",
              type: "spring",
              stiffness: 200,
              damping: 30,
            }}
            animate={{}}
            className="h-[0.1rem] bg-[#AE0F26] w-10 -mb-4 rounded-md"
          />
        )}
        {open ? (
          <motion.span
            transition={{ duration: 0.3, ease: "easeInOut" }}
            animate={{ rotate: 45 }}
            className="h-[0.1rem] bg-[#AE0F26] w-10 -mt-6  rounded-md"
          />
        ) : (
          <motion.span
            transition={{
              duration: 0.2,
              ease: "easeInOut",
              type: "spring",
              stiffness: 200,
              damping: 30,
            }}
            className="h-[0.1rem] bg-[#AE0F26] w-10 -mt-4  rounded-md"
          />
        )}
      </div>
      <nav>
        <AnimatePresence>
          {open ? (
            <motion.ul
              exit={{ opacity: 0, scale: 0.1, y: [0, -5, -10] }}
              initial={{ opacity: 1, scale: 0.1 }}
              animate={{
                opacity: [0, 0.5, 1],
                scale: 1,
                y: [-10, -5, 0],
              }}
              transition={{ duration: 0.5, ease: [0.5, 0.1, 0.5, 0.8] }}
              className={` ${
                open
                  ? "w-screen mt-4 absolute rounded-xl bg-slate-300 -ml-10"
                  : "hidden"
              }`}
            >
              {links.map((item, idx) => (
                <li
                  key={idx}
                  className="hover:bg-[#00092C] hover:text-white duration-200 rounded-lg font-medium flex items-center gap-x-4 cursor-pointer p-2"
                >
                  <a href={item.href}>{item.title}</a>
                </li>
              ))}
            </motion.ul>
          ) : null}
        </AnimatePresence>
      </nav>
    </nav>
  );
}
