import { Routes, Route } from "react-router-dom";
import Markets from "../pages/Markets/Markets";
import StockDetails from "../pages/StockDetails/StockDetails";

const AppRoutes = () => (
  <Routes>
    <Route path="/Markets" element={<Markets />} />
    <Route path="/stockdetails/:symbol" element={<StockDetails />} />
  </Routes>
);

export default AppRoutes;
