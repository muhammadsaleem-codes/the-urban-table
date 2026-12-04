
import { Link, NavLink } from "react-router-dom";
import { Menu as MenuIcon, X } from "lucide-react";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const links = [
    ["Home", "/"],
    ["Menu", "/menu"],
    ["Our Story", "/about"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        THE URBAN <span>TABLE.</span>
      </Link>

      <button className="mobile-toggle" onClick={() => setOpen(!open)}>
        {open ? <X /> : <MenuIcon />}
      </button>

      <nav className={open ? "nav-links active" : "nav-links"}>
        {links.map(([label, path]) => (
          <NavLink
            key={path}
            to={path}
            onClick={() => setOpen(false)}
            className={({ isActive }) => isActive ? "nav-active" : ""}
          >
            {label}
          </NavLink>
        ))}

        <NavLink
          to="/cart"
          onClick={() => setOpen(false)}
          className={({ isActive }) => isActive ? "nav-active" : ""}
        >
          Cart ({totalItems})
        </NavLink>

        <Link
          to="/reservation"
          className="nav-button"
          onClick={() => setOpen(false)}
        >
          Book a Table
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
