import { Routes, Route } from "react-router-dom";
import StockDetails from "./pages/StockDetails/StockDetails";
import Splash from "./pages/Splash/Splash";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Markets from "./pages/Markets/Markets";
import Portfolio from "./pages/Portfolio/Portfolio";
import Transactions from "./pages/Transactions/Transactions";
import Watchlist from "./pages/Watchlist/Watchlist";
import Profile from "./pages/Profile/Profile";
import Settings from "./pages/Settings/Settings";
import ChangePassword from "./pages/ChangePassword/ChangePassword";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/Markets" element={<Markets />} />
      <Route path="/Portfolio" element={<Portfolio />} />
      <Route path="/StockDetails/:symbol" element={<StockDetails />} />
      <Route path="/Transactions" element={<Transactions />} />
      <Route path="/Watchlist" element={<Watchlist />} />
      <Route path="/Profile" element={<Profile />} />
      <Route path="/Settings" element={<Settings />} />
      <Route
  path="/change-password"
  element={<ChangePassword />}
/>
    </Routes>
  );
}

export default App;
