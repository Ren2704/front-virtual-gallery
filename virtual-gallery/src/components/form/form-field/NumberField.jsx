import './FormField.css';

function NumberField({label, name, placeholder, min, max, step, required, error, helperText}) {
    return (
        <div className="input-group">
            <label>
                {label}
                {required && <span className="required-star">*</span>}
            </label>
            <input
                name={name}
                type="number"
                placeholder={placeholder}
                min={min}
                max={max}
                step={step}
                required={required}
            />
            {error && <span className="error-message">{error}</span>}
            {helperText && !error && <span className="helper-text">{helperText}</span>}
        </div>
    );
}

export default NumberField;
