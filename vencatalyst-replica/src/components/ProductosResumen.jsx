import { useRef } from "react";
import { useInView } from "framer-motion";
import galponImg from "../assets/vencatalys12.png";

export function ProductosResumen() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="flex py-3 flex-col md:flex-row bg-slate-800 items-center text-white -mt-[0.05rem] z-10">
      <article
        className="bg-slate-800 w-auto  h-auto md:h-full flex flex-col items-center"
        ref={ref}
        style={{
          transform: isInView ? "none" : "translateY(-200px)",
          opacity: isInView ? 1 : 0,
          transition: "all 0.5s cubic-bezier(0.17, 0.25, 0.55, 1) 0.5s",
        }}
      >
        <ul className="text-sm lg:text-lg mx-5 py-5 list-inside list-disc">
          <li className="max-auto">
            VENFOAM: Espumantes Mezclas de Solventes Orgánicos.os, Dispersantes
            de Parafina, y Desmulsificantes
          </li>
          <li className="max-auto">
            VENPERSE®: Antiespumantes y dispersantes
          </li>
          <li className="max-auto">
            VENFLOC®: Agentes floculantes y coagulantes aniónicos, catiónicos,
            no iónicos
          </li>
        </ul>
        <a
          href="./Productos"
          type="button"
          className="cursor-pointer h-auto w-auto px-6 py-3 rounded-xl bg-[#AE0F26] hover:font-bold duration-200 hover:bg-slate-100 hover:text-black hover:scale-110 max-md:mb-3"
        >
          Ver Productos
        </a>
      </article>
      <div
        className="bg-slate-800 w-full h-auto md:h-full md:w-auto"
        ref={ref}
        style={{
          transform: isInView ? "none" : "translateY(-200px)",
          opacity: isInView ? 1 : 0,
          transition: "all 0.5s cubic-bezier(0.17, 0.25, 0.55, 1) 0.7s",
        }}
      >
        <img
          src={galponImg}
          className="h-auto w-full mx-auto rounded-full"
          alt="Galpon"
        />
      </div>
      <article
        className="bg-slate-800 w-auto h-auto md:h-full flex flex-col items-center"
        ref={ref}
        style={{
          transform: isInView ? "none" : "translateY(-200px)",
          opacity: isInView ? 1 : 0,
          transition: "all 0.5s cubic-bezier(0.17, 0.25, 0.55, 1) 0.9s",
        }}
      >
        <ul className="text-sm lg:text-lg mx-5 py-5 list-inside list-disc">
          <li className=" mx-auto">
            VENTROL®: Inhibidores / protectores de incrustaciones y corrosiones,
            secuestrante de 02
          </li>
          <li className=" mx-auto">
            VENOIL: Dispersantes de Asfaltenos, Dispersantes de Parafina, y
            Desmulsificantes
          </li>
          <li className=" mx-auto">
            VENSAN®: Bactericidas, fungicidas, algicidas
          </li>
        </ul>
        <a
          href="./Productos"
          type="button"
          className="cursor-pointer h-auto w-auto px-6 py-3 rounded-xl hover:font-bold duration-200 hover:bg-slate-100 hover:text-black bg-[#AE0F26] hover:scale-110"
        >
          Ver Productos
        </a>
      </article>
    </div>
  );
}
