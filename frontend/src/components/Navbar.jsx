import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';
function Navbar() {
    return (
        
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                
                <Link to="/">
                    <img src={logo} alt="LandedYEG" className="h-12 w-auto" />
                </Link>
                
            </div>
            <div className="navbar-end">
                <ul className="menu menu-horizontal px-1">
                    <li><Link to='/login'>Log in</Link></li>
                    <li><Link to='/register'>Sign up</Link></li>
                </ul>
            

            </div>

        </div>
        
    )
}

export default Navbar