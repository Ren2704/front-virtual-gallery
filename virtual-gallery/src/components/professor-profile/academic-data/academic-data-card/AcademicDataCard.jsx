import './AcademicDataCard.css';

function AcademicDataCard({label, value, shortLabel}) {
    return (
        <div className="info-card">
            <span>{label}</span>
            <strong>{value}</strong>
            <small>{shortLabel}</small>
        </div>
    );
}

export default AcademicDataCard;
