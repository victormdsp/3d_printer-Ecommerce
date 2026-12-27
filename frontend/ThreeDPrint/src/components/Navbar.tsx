import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../pages/Login/User';

const COMPANY_NAME = 'PrintShop';

export function Navbar() {
  const { user, staff, signIn, logout } = useAuth();

  return (
    <header className="nav">
      <Link to="/" className="brand">{COMPANY_NAME}</Link>
      <nav className="nav-links">
        <NavLink to="/products">Products</NavLink>
        <div className="user-menu">
          <button className="avatar" aria-label="Account menu">
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt="" />
            ) : user ? (
              user.name[0]
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0z" />
              </svg>
            )}
          </button>
          <div className="dropdown">
            <div className="dropdown-panel">
              {user ? 
                staff ?
                ( <>
                    <Link to="/account">My account</Link>
                    <Link to="/productsConf">Products</Link>
                    <Link to="/printers">Printers</Link>
                    <Link to="/materials">Materials</Link>
                    <Link to="/financial">Financial</Link>
                    <button onClick={logout}>Logout</button>
                  </>
                ) : 
                (
                  <>
                    <Link to="/account">My account</Link>
                    <Link to="/orders">Previous orders</Link>
                    <Link to="/saved">Saved products</Link>
                    <button onClick={logout}>Logout</button>
                  </>
                ) : (
                <>
                  {/* signIn is the mock. Point these at your auth pages. */}
                  <button onClick={signIn}>Sign in</button>
                  <Link to="/sign-up">Sign up</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
