import { NavLink } from "react-router";

export function Footer() {
  const setActive = ({ isActive }: { isActive: boolean }) =>
    isActive ? "active-link" : "";
  return (
    <>
      <footer className="footer">
        <ul className="nav">
          <li>
            <NavLink to={"/"} className={setActive}>
              Popular
            </NavLink>
          </li>
          <li>
            <NavLink to={"/now-playing"} className={setActive}>
              Now Playing
            </NavLink>
          </li>
          <li>
            <NavLink to={"/upcoming"} className={setActive}>
              Upcoming
            </NavLink>
          </li>
          <li>
            <NavLink to={"/top-rated"} className={setActive}>
              Top Rated
            </NavLink>
          </li>
        </ul>
      </footer>
    </>
  );
}
