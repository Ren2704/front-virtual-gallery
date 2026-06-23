import './MenuButton.css';

function MenuButton({label, isActive, onClick}) {
    return (
        <button className={`menu-item ${isActive ? 'active' : ''}`} onClick={onClick}>
            {label}
        </button>
    );
}

export default MenuButton;
