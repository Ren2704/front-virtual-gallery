import './FormField.css';

function InputField({label, name, type, placeholder, required, error, helperText}) {
    return (
        <div className="input-group">
            <label>
                {label}
                {required && <span className="required-star">*</span>}
            </label>
            <input
                name={name}
                type={type}
                placeholder={placeholder}
                required={required}
            />
            {error && <span className="error-message">{error}</span>}
            {helperText && !error && <span className="helper-text">{helperText}</span>}
        </div>
    );
}

export default InputField;
