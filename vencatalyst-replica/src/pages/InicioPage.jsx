import { MobileMenu } from "../components/MobileMenu";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Servicios } from "../components/Servicios";
import { ProductosBanner } from "../components/ProductosBanner";
import { ProductosResumen } from "../components/ProductosResumen";
import { Contacto } from "../components/Contacto";
import { Footer } from "../components/Footer";
import { WhatsappButton } from "../components/WhatsappButton";

export function InicioPage() {
  return (
    <div className="font-poppins">
      <nav className="flex mx-4 fixed top-4 right-1 z-50 md:hidden">
        <MobileMenu />
      </nav>
      <Header />
      <div className="m-auto relative h-[0.05rem] w-full  bg-white" />
      <Hero />
      <main className="bg-slate-100 flex flex-col">
        <section id="Servicios">
          <Servicios />
        </section>
        <ProductosBanner />
        <ProductosResumen />
        <section id="Contacto">
          <Contacto />
        </section>
        <Footer />
      </main>
      <div className="z-50 fixed">
        <WhatsappButton />
      </div>
    </div>
  );
}
