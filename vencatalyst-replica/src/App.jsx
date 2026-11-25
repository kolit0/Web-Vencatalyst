import { BrowserRouter, Route, Routes } from "react-router-dom";
import { InicioPage } from "./pages/InicioPage";
import { ProductosPage } from "./pages/ProductosPage";
import { CategoryPage } from "./pages/CategoryPage";
import {
  getAlimentos,
  getIndustrial,
  getPinturas,
  getCalderas,
  getAguas,
} from "./api/productos.api";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<InicioPage />} />
        <Route path="/Inicio" element={<InicioPage />} />
        <Route path="/Productos" element={<ProductosPage />} />
        <Route
          path="/Productos/Alimentos"
          element={
            <CategoryPage
              title="Alimentos"
              fetcher={getAlimentos}
              containerClassName="flex flex-col md:grid md:grid-cols-3 bg-slate-800"
            />
          }
        />
        <Route
          path="/Productos/Industrial"
          element={<CategoryPage title="Industrial" fetcher={getIndustrial} />}
        />
        <Route
          path="/Productos/Pinturas"
          element={<CategoryPage title="Pinturas" fetcher={getPinturas} />}
        />
        <Route
          path="/Productos/Calderas"
          element={<CategoryPage title="Calderas" fetcher={getCalderas} />}
        />
        <Route
          path="/Productos/Aguas"
          element={
            <CategoryPage
              title="Aguas"
              fetcher={getAguas}
              containerClassName="flex flex-col md:grid md:grid-cols-3 bg-slate-800"
              useSpanDivider
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
