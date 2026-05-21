import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mx-auto hidden sm:block mb-8">
      <NavLink to="about" data-cy="about-link">
        <p className="text-xs text-center text-main">Team 14 Olives</p>
      </NavLink>
      <p className="text-[6px] text-center uppercase text-muted">
        © Copy it! It's your right 2026
      </p>
    </footer>
  );
};

export default Footer;
