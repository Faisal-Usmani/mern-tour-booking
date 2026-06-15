import { Link } from "react-router-dom";
import logoWhite from "../../../public/images/logo-white.png";
import userImage from "../../../public/images/users/default.jpg";

export default function Header() {
  const isLoggedIn = false;

  return (
    <header className="header">
      <nav className="nav nav--tours">
        <Link to="/" className="nav__el">
          All tours
        </Link>

        <form className="nav__search">
          <button className="nav__search-btn">
            <svg>
              <use href="/images/icons.svg#icon-search" />
            </svg>
          </button>

          <input
            type="text"
            placeholder="Search tours"
            className="nav__search-input"
          />
        </form>
      </nav>

      <div className="header__logo">
        <img
          src={logoWhite}
          alt="Natours logo"
        />
      </div>

      <nav className="nav nav--user">
        {isLoggedIn ? (
          <>
            <Link to="/account" className="nav__el">
              My bookings
            </Link>

            <Link to="/account" className="nav__el">
              <img
                src={userImage}
                alt="User"
                className="nav__user-img"
              />
              <span>Jonas</span>
            </Link>
          </>
        ) : (
          <>
            <Link to="/login" className="nav__el">
              Log in
            </Link>

            <Link
              to="/signup"
              className="nav__el nav__el--cta"
            >
              Sign up
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}