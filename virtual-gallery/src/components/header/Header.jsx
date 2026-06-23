import { NavLink, useLocation } from 'react-router-dom';
import './Header.css';

function Header({ title }) {
    const location = useLocation();

    return (
        <header className="header">
            <h1 className="header-title">{title}</h1>
            <div className="header-buttons">
                <NavLink 
                    to="/catalogs"
                    className={`header-btn btn-nav ${location.pathname === '/catalogs' ? 'active' : ''}`}
                >
                    справочники
                </NavLink>
                <NavLink 
                    to="/search-professor"
                    className={`header-btn btn-nav ${location.pathname === '/search-professor' ? 'active' : ''}`}
                >
                    выдающиеся личности
                </NavLink>
                <NavLink 
                    to="/new-user"
                    className={`header-btn btn-nav ${location.pathname === '/new-user' ? 'active' : ''}`}
                >
                    создать пользователя
                </NavLink>
                <button className="header-btn btn-exit">
                    Выход
                </button>
            </div>
        </header>
    );
}

export default Header;
