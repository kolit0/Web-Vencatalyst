import { FaInstagram } from "react-icons/fa6";
import logo from "../assets/Vencatalyst_sin-fondo-1024x229.png";

export function Footer() {
  return (
    <footer className="bg-slate-800 flex max-md:items-center flex-col md:flex-row gap-5">
      <div className="w-[80%]  md:w-[40vh] h-auto flex bg-slate-800 justify-center">
        <img
          src={logo}
          className="w-auto h-auto my-3 px-10"
          alt="Vencatalyst-logo"
        />
      </div>
      <div className="px-3 md:-ml-10 flex flex-col md:flex-row items-center justify-center gap-3 w-auto">
        <p className="text-white md:border-r-2 md:pr-2">
          Copyright © 2024 Vencatalyst | Todos los Derechos reservados.
        </p>
        <p className="text-white md:border-r-2 md:pr-2">
          Made by Otniel Jimenez / kolo03057@gmail.com
        </p>
      </div>
      <nav className="flex items-center justify-center md:px-3">
        <a
          className="flex flex-col items-center"
          href="https://www.instagram.com/vencatalyst?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
          target=" _blank"
          alt="Instagram"
        >
          <h3 className="text-white">Instagram:</h3>
          <FaInstagram className="text-4xl text-white cursor-pointer" />
        </a>
      </nav>
    </footer>
  );
}
