import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <h1>BuildLink</h1>
        </div>

        <div className="header-actions">
          <Link to="/login" className="button button--ghost">
            Login
          </Link>
          <a href="#signup" className="button">
            Sign up
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
