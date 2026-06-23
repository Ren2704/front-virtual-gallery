import './Card.css';

function Card({ title, children, className }) {
    return (
        <div className={`card ${className || ''}`}>
            {title && <h1>{title}</h1>}
            {children}
        </div>
    );
}

export default Card;
