import { motion } from "framer-motion";
import quimicoBg from "../assets/quimico.jpg";

export function Hero() {
  return (
    <header
      className=" flex flex-col items-center justify-center m-auto gap-3 bg-cover bg-center md:bg-top bg-blend-multiply w-auto md:h-[39rem] h-screen -mt-20"
      style={{ backgroundImage: `url(${quimicoBg})` }}
    >
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, scale: 1, y: [-20, -10, -5, -2, 0] }}
        transition={{ duration: 1.2, ease: [0, 0.3, 0.5, 1] }}
      >
        <h1 className="text-2xl md:text-5xl text-white font-bold text-center mb-3">
          INDUSTRIA QUÍMICA
        </h1>
        <p className="text-white text-md md:text-lg md:px-40 px-3 text-center">
          Es la fabricación de compuestos químicos especializados. Nuestros
          productos son utilizados en agricultura, industria de alimentos,
          manufactura de pulpa y papel, pinturas, textiles, plásticos,
          petroquímica, petrolera, centrales azucareros, destilerías,
          aserraderos, tratamientos de aguas, etc.
        </p>
      </motion.main>
    </header>
  );
}
