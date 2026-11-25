import { useEffect, useState } from "react";
import { Listbox } from "@headlessui/react";

export function ProductList({ fetcher, containerClassName = "" }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await fetcher();
      setProducts(res.data);
    }
    load();
  }, [fetcher]);

  return (
    <div className={containerClassName || undefined}>
      {Array.isArray(products) &&
        products?.map((item) => (
          <Listbox key={item.id} value={item} onChange={item.title}>
            <Listbox.Button className="font-bold h-auto w-auto px-6 py-3 rounded-xl my-2 mx-3 text-white focus:text-black focus:font-bold hover:text-black hover:font-bold duration-200 hover:bg-slate-300 focus-visible:bg-slate-300 focus bg-[#ed1939]">
              <h2 className="text-xl">{item.title}</h2>
            </Listbox.Button>
            <Listbox.Options
              anchor="bottom"
              transition
              className=" origin-top md:w-[30%] transition duration-200 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 p-4"
            >
              <Listbox.Option
                key={item.id}
                value={item}
                className="data-[focus]:bg-black"
              >
                <div className="w-auto h-auto gap-3 justify-between flex flex-col items-center border-4 border-black bg-white text-black">
                  <h2 className="text-xl md:text-2xl font-semibold flex items-center flex-col">
                    {" Descripción:"}
                    <p className="text-base md:text-lg font-normal flex justify-center px-3">
                      {item.description}
                    </p>
                  </h2>
                  <h3 className="text-xl md:text-2xl font-semibold flex items-center flex-col">
                    {" Presentación:"}
                    <p className="text-base md:text-lg font-normal flex justify-center">
                      {item.presentation}
                    </p>
                  </h3>
                  <img className="h-32 w-auto" src={item.imageProduct} />
                  <h2 className="text-xl md:text-2xl font-semibold flex items-center flex-col">
                    {" Identificación de Peligros:"}
                    <img className="h-28 w-auto" src={item.imageDanger} />
                  </h2>
                </div>
              </Listbox.Option>
            </Listbox.Options>
          </Listbox>
        ))}
    </div>
  );
}
