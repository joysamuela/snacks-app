import {Link} from "react-router-dom"
export function Header(){
    return(
        <nav className="navbar">
         <Link to="/"className="nav-btn">Accueil</Link>
         <Link to="/Menu"className="nav-btn">Menu</Link>
         <Link to="/contact"className="nav-btn">Contact </Link>
        </nav>
        

    )
}
