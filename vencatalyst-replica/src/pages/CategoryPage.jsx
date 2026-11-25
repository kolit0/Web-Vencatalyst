import { MobileMenu } from "../components/MobileMenu";
import { Header } from "../components/Header";
import { CategoryBanner } from "../components/CategoryBanner";
import { ProductList } from "../components/ProductList";
import { Contacto } from "../components/Contacto";
import { WhatsappButton } from "../components/WhatsappButton";
import { Footer } from "../components/Footer";

export function CategoryPage({
  title,
  fetcher,
  containerClassName = "",
  useSpanDivider = false,
}) {
  return (
    <div className="font-poppins">
      <nav className="flex mx-4 fixed top-4 right-1 z-50 md:hidden">
        <MobileMenu />
      </nav>
      <Header />
      {useSpanDivider ? (
        <span className="m-auto relative h-[0.05rem] w-full  bg-white" />
      ) : (
        <div className="m-auto relative h-[0.05rem] w-full  bg-white" />
      )}
      <CategoryBanner title={title} />
      <ProductList fetcher={fetcher} containerClassName={containerClassName} />
      <Contacto />
      <div className="z-50 fixed">
        <WhatsappButton />
      </div>
      <Footer />
    </div>
  );
}
