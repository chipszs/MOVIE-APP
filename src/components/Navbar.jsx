import '../css/Navbar.css'
import { Link } from 'react-router-dom'

function Navbar(){
    return(
        <div className="navbar">
            <div className="navbar-left">
                <div className="logo">Movie app</div>
            </div>
            <div className="navbar-right">
                <ul>
                    <Link className='link' to='/'>Home</Link>
                    <Link className='link' to='/favorites'>Favorites</Link>
                </ul>
            </div>
        </div>
    )
}

export default Navbar