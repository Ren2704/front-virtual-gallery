import './InformationCard.css';

function InformationCard({title, children}) {
    return (
        <div className="card">
            <div className="section-title">
                {title}
            </div>
            <div className="card-content">
                {children}
            </div>
        </div>
    );
}

export default InformationCard;
