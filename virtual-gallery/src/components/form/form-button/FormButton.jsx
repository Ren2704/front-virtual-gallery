import './FormButton.css';

function FormButton({type, children}) {
    return (
        <button className="btn" type={type}>
            {children}
        </button>
    );
}

export default FormButton;
