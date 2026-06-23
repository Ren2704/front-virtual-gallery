import './EditButton.css';

function EditButton({children, onClick}) {
    return (
        <button className="full-edit-btn" onClick={onClick}>
            {children}
        </button>
    );
}

export default EditButton;
