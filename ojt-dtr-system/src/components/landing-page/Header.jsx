import { ojtDtrLogo } from "../../assets/images/logos";
import { scroller } from "react-scroll";
import { useState } from "react";
import { Link } from "react-router";

function NavScrollLink({ to, children, onBeforeScroll }) {
  const [hovered, setHovered] = useState(false);

  const handleClick = () => {
    if (onBeforeScroll) onBeforeScroll();
    scroller.scrollTo(to, { smooth: true, duration: 600, offset: -64 });
  };

  return (
    <button
      onClick={handleClick}
      style={{ color: hovered ? "#FFFFFF" : "#000000" }}
      className="transition-colors duration-200 font-medium text-sm cursor-pointer bg-transparent border-none p-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </button>
  );
}

function NavLink({ to, children, className = "", defaultColor = "#000000", hoverColor = "#FFFFFF", style = {} }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={to}
      style={{ color: hovered ? hoverColor : defaultColor, textDecoration: "none", ...style }}
      className={`transition-colors duration-200 font-medium text-sm cursor-pointer ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </Link>
  );
}

export default function Header() {
  return (
    <>
      <div className="flex items-center justify-between h-15 my-5 mx-20 bg-[#fad39a] rounded-3xl">
        <div className="p-2">
          <img className="h-20 w-20" src={ojtDtrLogo} alt="OJT DTR Logo" />
        </div>

        <div className="flex gap-10 ml-28">
          <NavScrollLink to="home">Home</NavScrollLink>
          <NavScrollLink to="guro-in-a-box">Features</NavScrollLink>
          <NavScrollLink to="courses">How It Works</NavScrollLink>
          <NavScrollLink to="about-section">Preview</NavScrollLink>
        </div>

        <div className="flex items-center gap-10 mr-8">
          <NavLink to="/login">Sign in</NavLink>
          <NavLink
            to="/register"
            defaultColor="#FFFFFF"
            hoverColor="#ACBFA4"
            style={{
              backgroundColor: "#262626",
              padding: "0.5rem 1.5rem",
              borderRadius: "0.5rem",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            className="hover:scale-105"
          >
            Get Started
          </NavLink>
        </div>
      </div>
    </>
  );
}