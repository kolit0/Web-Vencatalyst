import { MobileMenu } from "../components/MobileMenu";
import { Header } from "../components/Header";
import { CategoryBanner } from "../components/CategoryBanner";
import { Contacto } from "../components/Contacto";
import { WhatsappButton } from "../components/WhatsappButton";
import { Footer } from "../components/Footer";

const categories = [
  { label: "Alimenticio", href: "./Productos/Alimentos" },
  { label: "Industrial", href: "./Productos/Industrial" },
  { label: "Pinturero", href: "./Productos/Pinturas" },
  { label: "Calderas", href: "./Productos/Calderas" },
  { label: "Tratamieto de Aguas", href: "./Productos/Aguas" },
];

export function ProductosPage() {
  return (
    <div className="font-poppins">
      <nav className="flex mx-4 fixed top-4 right-1 z-50 md:hidden">
        <MobileMenu />
      </nav>
      <Header />
      <div className="m-auto relative h-[0.05rem] w-full  bg-white" />
      <CategoryBanner title="Productos" isRootProducts />
      <section className="w-full h-auto bg-slate-800 flex flex-col">
        <div className="flex justify-center items-center w-full h-auto">
          <h1 className="text-white text-5xl font-bold p-5">Categorías</h1>
        </div>
        <nav className="flex flex-col text-white font-semibold gap-5 mx-14 py-10">
          {categories.map((cat) => (
            <nav key={cat.href} className="h-auto w-auto">
              <a href={cat.href}>
                <button className="cursor-pointer  h-auto w-full px-6 py-3 rounded-xl hover:font-bold duration-200 hover:bg-slate-100 hover:text-black bg-[#ed1939] hover:scale-105">
                  {cat.label}
                </button>
              </a>
            </nav>
          ))}
        </nav>
      </section>
      <Contacto />
      <div className="z-50 fixed">
        <WhatsappButton />
      </div>
      <Footer />
    </div>
  );
}
