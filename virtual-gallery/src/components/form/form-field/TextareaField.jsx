import './FormField.css';

function TextareaField({label, name, placeholder, rows = 4, required, error, helperText}) {
    return (
        <div className="input-group">
            <label>
                {label}
                {required && <span className="required-star">*</span>}
            </label>
            <textarea
                name={name}
                placeholder={placeholder}
                rows={rows}
                required={required}
            />
            {error && <span className="error-message">{error}</span>}
            {helperText && !error && <span className="helper-text">{helperText}</span>}
        </div>
    );
}

export default TextareaField;
