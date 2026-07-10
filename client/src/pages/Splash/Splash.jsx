import "./Splash.css";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo/logo.png";

function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-container">
      <div className="splash-content">
        <img src={logo} alt="SB Stocks" className="logo" />

        <h1 className="title">
          SB <span>Stocks</span>
        </h1>

        <p className="tagline">Trade smarter. Risk nothing.</p>

        <div className="loader">
          <div className="loader-fill"></div>
        </div>
      </div>
    </div>
  );
}

export default Splash;
