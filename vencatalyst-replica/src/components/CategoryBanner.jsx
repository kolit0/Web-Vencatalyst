import { CiMenuBurger } from "react-icons/ci";
import { PiGreaterThan } from "react-icons/pi";
import bannerBg from "../assets/9052725-1024x768.jpg";

export function CategoryBanner({ title, isRootProducts = false }) {
  return (
    <header
      className=" bg-opacity-60 bg-gray-900 flex flex-col items-start justify-center m-auto bg-cover bg-center md:bg-center bg-blend-multiply w-auto md:h-[30rem] h-screen -mt-24"
      style={{ backgroundImage: `url(${bannerBg})` }}
    >
      <div className="bg-gray-300 bg-opacity-40 backdrop-blur-md text-white h-20 place-items-center flex w-full">
        <h1 className="text-5xl px-5 font-semibold">{title}</h1>
      </div>
      <nav className={isRootProducts ? "px-5" : "px-2"}>
        <ul className=" flex gap-x-1">
          <li className="flex items-center">
            <CiMenuBurger className="text-white font-bold size-5" />
          </li>
          <li className="flex items-end">
            <a href="../">
              <h2 className="text-white text-2xl font-bold duration-200 underline hover:text-[#ed1939]">
                Inicio
              </h2>
            </a>
          </li>
          <li className="flex items-center">
            <PiGreaterThan className="text-white font-bold size-4" />
          </li>
          {isRootProducts ? (
            <li className="flex items-end">
              <h2 className="text-white text-lg font-bold">Productos</h2>
            </li>
          ) : (
            <>
              <li className="flex items-end">
                <a href="../Productos">
                  <h2 className="text-white text-2xl font-bold duration-200 underline hover:text-[#ed1939]">
                    Productos
                  </h2>
                </a>
              </li>
              <li className="flex items-center">
                <PiGreaterThan className="text-white font-bold size-4" />
              </li>
              <li className="flex items-end">
                <h2 className="text-white text-lg font-bold">{title}</h2>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
