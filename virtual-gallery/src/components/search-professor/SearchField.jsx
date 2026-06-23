import './SearchField.css';

function SearchField({ label, type, placeholder, value, onChange, isPhotoInput = false }) {
    return (
        <div className="search-group">
            <label>{label}</label>
            {isPhotoInput ? (
                <input
                    type={type}
                    accept="image/*"
                    onChange={onChange}
                    className="photo-input"
                />
            ) : (
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                />
            )}
        </div>
    );
}

export default SearchField;
