import './BackButton.css';
import {useNavigate} from "react-router-dom";

function BackButton() {
    const navigate = useNavigate();

    const handleBack = () => {
        navigate(-1);
    };

    return (
        <button className="back-btn" onClick={handleBack}>
            ← Назад
        </button>
    );
}

export default BackButton;
