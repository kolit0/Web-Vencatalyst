import logo from "../assets/Vencatalyst_sin-fondo-1024x229.png";

function NavMenu() {
  return (
    <nav className="w-auto h-auto flex items-center">
      <ul className="flex  text-xl text-white h-full items-center">
        <li className="hover:bg-[#00092C] hover:text-[#ed1939] cursor-pointer duration-200 h-full flex items-center px-5">
          <a className="" href="../">
            Inicio
          </a>
        </li>
        <li className="hover:bg-[#00092C] hover:text-[#ed1939] cursor-pointer duration-200 h-full flex items-center px-5">
          <a href="../#Servicios">Servicios</a>
        </li>
        <li className="hover:bg-[#00092C] hover:text-[#ed1939] cursor-pointer duration-200 h-full flex items-center px-5">
          <a href="../Productos">Productos</a>
        </li>
        <li className="hover:bg-[#00092C] hover:text-[#ed1939] cursor-pointer duration-200 h-full flex items-center px-5">
          <a href="../#Contacto">Contacto</a>
        </li>
      </ul>
    </nav>
  );
}

export function Header() {
  return (
    <header className="w-auto h-20 flex justify-between bg-[#ffffff1e]  backdrop-blur-sm">
      <div className="w-auto h-20 flex ">
        <img
          src={logo}
          className="w-auto h-auto my-3 ml-5"
          alt="Vencatalyst-logo"
        />
      </div>
      <div className="max-md:hidden flex">
        <NavMenu />
      </div>
      <div></div>
    </header>
  );
}
