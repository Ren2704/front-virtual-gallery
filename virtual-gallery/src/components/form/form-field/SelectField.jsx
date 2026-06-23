import './FormField.css';

function SelectField({label, name, options, required, error, helperText}) {
    return (
        <div className="input-group">
            <label>
                {label}
                {required && <span className="required-star">*</span>}
            </label>
            <select name={name} required={required}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && <span className="error-message">{error}</span>}
            {helperText && !error && <span className="helper-text">{helperText}</span>}
        </div>
    );
}

export default SelectField;
