import './FormCard.css';

function FormCard({children}) {
    return (
        <div className="centered-page">
            <div className="auth-wrapper">
                <div className="auth-card">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default FormCard;
