import './ActionButtons.css';

function ActionButtons({ className, onClick, children }) {
    return (
        <button className={className} onClick={onClick}>
            {children}
        </button>
    );
}

export default ActionButtons;
