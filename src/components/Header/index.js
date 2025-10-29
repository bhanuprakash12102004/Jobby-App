import {withRouter, Link} from 'react-router-dom'
import {BsBriefcase} from 'react-icons/bs'
import {IoMdHome} from 'react-icons/io'
import Cookies from 'js-cookie'
import './index.css'

const Header = props => {
  const clickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <nav>
      <div className="large-header-container">
        <Link to="/">
          <img
            className="logo-image"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
          />
        </Link>
        <ul className="row-arrange">
          <li>
            <Link className="text" to="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="text" to="/jobs">
              Jobs
            </Link>
          </li>
        </ul>
        <button
          aria-label="desktop-logout-button"
          className="button-log"
          type="button"
          onClick={clickLogout}
        >
          Logout
        </button>
      </div>
      <div className="mobile-header-container">
        <Link to="/">
          <img
            className="logo-image"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
          />
        </Link>

        <ul className="row-arrange-mobile">
          <li>
            {' '}
            <Link className="icon" to="/">
              <IoMdHome />
            </Link>
          </li>
          <li>
            {' '}
            <Link className="icon" to="/jobs">
              <BsBriefcase />
            </Link>
          </li>
          <li>
            {' '}
            <button
              type="button"
              onClick={clickLogout}
              className="button-icon"
              aria-label="mobile-logout-button"
            >
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-log-out-img.png"
                alt="logout icon"
                className="icon"
              />
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default withRouter(Header)
