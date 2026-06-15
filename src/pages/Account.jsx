import userImage from "/images/users/default.jpg";

export default function Account() {
  return (
    <main className="main">
      <div className="user-view">
        {/* Sidebar */}
        <nav className="user-view__menu">
          <ul className="side-nav">
            <li className="side-nav--active">
              <a href="#">
                <svg>
                  <use href="/images/icons.svg#icon-settings" />
                </svg>
                Settings
              </a>
            </li>

            <li>
              <a href="#">
                <svg>
                  <use href="/images/icons.svg#icon-briefcase" />
                </svg>
                My bookings
              </a>
            </li>

            <li>
              <a href="#">
                <svg>
                  <use href="/images/icons.svg#icon-star" />
                </svg>
                My reviews
              </a>
            </li>

            <li>
              <a href="#">
                <svg>
                  <use href="/images/icons.svg#icon-credit-card" />
                </svg>
                Billing
              </a>
            </li>
          </ul>

          <div className="admin-nav">
            <h5 className="admin-nav__heading">Admin</h5>

            <ul className="side-nav">
              <li>
                <a href="#">
                  <svg>
                    <use href="/images/icons.svg#icon-map" />
                  </svg>
                  Manage tours
                </a>
              </li>

              <li>
                <a href="#">
                  <svg>
                    <use href="/images/icons.svg#icon-users" />
                  </svg>
                  Manage users
                </a>
              </li>

              <li>
                <a href="#">
                  <svg>
                    <use href="/images/icons.svg#icon-star" />
                  </svg>
                  Manage reviews
                </a>
              </li>

              <li>
                <a href="#">
                  <svg>
                    <use href="/images/icons.svg#icon-briefcase" />
                  </svg>
                  Manage bookings
                </a>
              </li>
            </ul>
          </div>
        </nav>

        {/* Content */}
        <div className="user-view__content">
          {/* Account Settings */}
          <div className="user-view__form-container">
            <h2 className="heading-secondary ma-bt-md">
              Your account settings
            </h2>

            <form className="form form-user-data">
              <div className="form__group">
                <label
                  htmlFor="name"
                  className="form__label"
                >
                  Name
                </label>

                <input
                  id="name"
                  type="text"
                  className="form__input"
                  defaultValue="Jonas Schmedtmann"
                  required
                />
              </div>

              <div className="form__group ma-bt-md">
                <label
                  htmlFor="email"
                  className="form__label"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  className="form__input"
                  defaultValue="admin@natours.io"
                  required
                />
              </div>

              <div className="form__group form__photo-upload">
                <img
                  src={userImage}
                  alt="User"
                  className="form__user-photo"
                />

                <input
                  type="file"
                  id="photo"
                  accept="image/*"
                  hidden
                />

                <label
                  htmlFor="photo"
                  className="btn-text"
                >
                  Choose new photo
                </label>
              </div>

              <div className="form__group right">
                <button
                  type="submit"
                  className="btn btn--small btn--green"
                >
                  Save settings
                </button>
              </div>
            </form>
          </div>

          <div className="line">&nbsp;</div>

          {/* Password Change */}
          <div className="user-view__form-container">
            <h2 className="heading-secondary ma-bt-md">
              Password change
            </h2>

            <form className="form form-user-settings">
              <div className="form__group">
                <label
                  htmlFor="password-current"
                  className="form__label"
                >
                  Current password
                </label>

                <input
                  id="password-current"
                  type="password"
                  className="form__input"
                  placeholder="••••••••"
                  minLength="8"
                  required
                />
              </div>

              <div className="form__group">
                <label
                  htmlFor="password"
                  className="form__label"
                >
                  New password
                </label>

                <input
                  id="password"
                  type="password"
                  className="form__input"
                  placeholder="••••••••"
                  minLength="8"
                  required
                />
              </div>

              <div className="form__group ma-bt-lg">
                <label
                  htmlFor="password-confirm"
                  className="form__label"
                >
                  Confirm password
                </label>

                <input
                  id="password-confirm"
                  type="password"
                  className="form__input"
                  placeholder="••••••••"
                  minLength="8"
                  required
                />
              </div>

              <div className="form__group right">
                <button
                  type="submit"
                  className="btn btn--small btn--green"
                >
                  Save password
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}