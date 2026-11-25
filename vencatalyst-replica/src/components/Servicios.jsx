import { useRef } from "react";
import { useInView } from "framer-motion";
import { FaIndustry } from "react-icons/fa6";
import { HiBeaker } from "react-icons/hi2";
import { PiAtom } from "react-icons/pi";
import maquinasImg from "../assets/01-31a.png";

export function Servicios() {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  const isInView1 = useInView(ref1, { once: false });
  const isInView2 = useInView(ref2, { once: false });
  const isInView3 = useInView(ref3, { once: false });
  const imgRef = useRef(null);
  const imgInView = useInView(imgRef, { once: true });

  return (
    <section className="h-auto flex flex-col  bg-slate-800">
      <div className="py-5">
        <h1 className="text-3xl md:text-5xl text-[#ed1939] text-center font-bold mx-auto ">
          Servicios
        </h1>
      </div>
      <ul className="py-5">
        <div className="grid grid-cols-2 gap-4">
          <ul
            ref={ref1}
            style={{
              transform: isInView1 ? "none" : "translateX(-200px)",
              opacity: isInView1 ? 1 : 0,
              transition: "all 0.5s cubic-bezier(0.17, 0.25, 0.55, 1) 0.1s",
            }}
            className="justify-center flex col-span-2"
          >
            <li className="flex flex-col  w-[70%] md:w-full  items-center bg-slate-800 text-white p-3">
              <FaIndustry className="size-10 md:size-12 text-[#ed1939]" />
              <h2 className="text-lg md:text-3xl font-semibold">Maquila</h2>
              <ul className="list-disc md:list-none md:text-center list-inside md:text-lg">
                <li>Reacciones Homogéneas</li>
                <li>Neutralización</li>
                <li>Mezclas Sólidas</li>
                <li>Mezclas Líquidas</li>
                <li>Envasado</li>
                <li>Ensacado</li>
              </ul>
            </li>
          </ul>
          <ul
            ref={ref2}
            style={{
              visibility: isInView2 ? "visible" : "hidden",
              transform: isInView2 ? "none" : "translateX(-200px)",
              opacity: isInView2 ? 1 : 0,
              transition: "all 0.5s cubic-bezier(0.17, 0.25, 0.55, 1) 0.3s",
            }}
            className="justify-center  flex col-span-2"
          >
            <li className="flex flex-col w-[70%]  md:w-[80%]  items-center bg-slate-800 text-white p-3">
              <HiBeaker className="size-10 text-[#ed1939]" />
              <h2 className="text-lg md:text-3xl font-semibold">
                Investigación y Desarrollo
              </h2>
              <ul className="list-disc md:text-center md:text-lg md:list-none list-inside">
                <li>Independiente</li>
                <li>Conjunta</li>
                <li>Desarrollo de Productos "Tailor Made"</li>
              </ul>
            </li>
          </ul>
          <ul
            ref={ref3}
            style={{
              transform: isInView3 ? "none" : "translateX(-200px)",
              opacity: isInView3 ? 1 : 0,
              transition: "all 0.5s cubic-bezier(0.17, 0.25, 0.55, 1) 0.5s",
            }}
            className="justify-center flex col-span-2"
          >
            <li className="flex flex-col  w-[70%] md:w-[60%]  items-center bg-slate-800 text-white p-3">
              <PiAtom className="size-10 text-[#ed1939]" />
              <h2 className="text-lg md:text-3xl font-semibold">Laboratorio</h2>
              <ul className="list-disc md:list-none md:text-lg md:text-center list-inside">
                <li>Gestión de Servicios Analíticos</li>
              </ul>
            </li>
          </ul>
        </div>
      </ul>
      <div className="bg-slate-300">
        <img
          ref={imgRef}
          style={{
            transform: imgInView ? "none" : "translateY(-200px)",
            opacity: imgInView ? 1 : 0,
            transition: "all 0.5s cubic-bezier(0.17, 0.25, 0.55, 1) 1.1s",
          }}
          src={maquinasImg}
          className=" px-10 md:w-[50%] mx-auto w-auto"
          alt="Maquinas"
        />
      </div>
    </section>
  );
}
