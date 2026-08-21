import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { setToken } = useAuth()
    
    function handleLogout() {
        setToken('')

    }
    return (
        
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                
                <Link to="/">
                    <img src={logo} alt="LandedYEG" className="h-12 w-auto" />
                </Link>
                
            </div>
            <div className="navbar-end">
                <ul className="menu menu-horizontal px-1">
                    <li>
                        <Link to="/dashboard" className="btn btn-ghost">
                            Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link to="/profile" className="btn btn-ghost">
                            Profile
                        </Link>
                    </li>
                    <li>
                        <button className="btn btn-error"
                                onClick={handleLogout}
                        >
                            Log out        
                        </button>
                    
                    </li>
                    
                </ul>
            

            </div>

        </div>
        
    )
}

export default Navbar