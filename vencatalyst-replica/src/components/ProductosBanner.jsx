import bannerBg from "../assets/01-47a.png";

export function ProductosBanner() {
  return (
    <section
      className=" flex flex-col items-center bg-cover bg-center w-full  h-auto"
      style={{ backgroundImage: `url(${bannerBg})` }}
    >
      <div className="w-full h-auto overflow-hidden my-6 md:my-12">
        <h1 className="text-5xl text-white text-center">Nuestros Productos:</h1>
      </div>
    </section>
  );
}
