import { useState } from 'react';
import InputField from "../../form/form-field/InputField.jsx";
import NumberField from "../../form/form-field/NumberField.jsx";
import TextareaField from "../../form/form-field/TextareaField.jsx";
import FormButton from "../../form/form-button/FormButton.jsx";
import { CATALOG_FIELDS } from "../../../constants/catalog-fields.js";
import "./CatalogForm.css";
import { api } from "../../../services/api.js";
import {
    AcademicDegreeCreateRequest,
    AcademicTitleCreateRequest,
    EducationSubjectCreateRequest,
    JobTitleCreateRequest,
    AchievementCreateRequest
} from "../../../services/models.js";

function CatalogForm({ activeMenu, onRefresh }) {
    const currentYear = new Date().getFullYear();
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const formConfig = CATALOG_FIELDS[activeMenu];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (error) setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        setLoading(true);
        setError(null);
        
        try {
            let response;

            const submitData = {
                name: formData.name,
                shortName: formData.shortName,
                description: formData.description,
                title: formData.title,
                year: formData.year ? parseInt(formData.year) : null,
            };

            switch (activeMenu) {
                case 'degrees':
                    response = await api.academicDegrees.create(
                        AcademicDegreeCreateRequest(submitData)
                    );
                    break;
                case 'titles':
                    response = await api.academicTitles.create(
                        AcademicTitleCreateRequest(submitData)
                    );
                    break;
                case 'subjects':
                    response = await api.educationSubjects.create(
                        EducationSubjectCreateRequest(submitData)
                    );
                    break;
                case 'jobs':
                    response = await api.jobTitles.create(
                        JobTitleCreateRequest(submitData)
                    );
                    break;
                case 'achievements':
                    response = await api.achievements.create(
                        AchievementCreateRequest(submitData)
                    );
                    break;
                default:
                    throw new Error('Неизвестный тип справочника');
            }

            console.log('Данные успешно отправлены:', response.data);

            setFormData({});

            if (onRefresh) {
                onRefresh();
            }

            const form = e.target;
            form.reset();
            
        } catch (err) {
            console.error('Ошибка при отправке данных:', err);
            setError(err.response?.data?.message || 'Ошибка при отправке данных');
        } finally {
            setLoading(false);
        }
    };

    if (!formConfig) return null;

    const renderInput = (field) => {
        if (field.type === 'textarea') {
            return (
                <div key={field.name}>
                    <TextareaField
                        label={field.label}
                        name={field.name}
                        placeholder={`Введите ${field.label.toLowerCase()}`}
                        rows={6}
                        required={field.required}
                        value={formData[field.name] || ''}
                        onChange={handleChange}
                    />
                </div>
            );
        }
        if (field.type === 'number') {
            return (
                <div key={field.name}>
                    <NumberField
                        label={field.label}
                        name={field.name}
                        placeholder={`Введите ${field.label.toLowerCase()}`}
                        min="1800"
                        max={currentYear}
                        required={field.required}
                        value={formData[field.name] || ''}
                        onChange={handleChange}
                    />
                </div>
            );
        }
        return (
            <div key={field.name}>
                <InputField
                    label={field.label}
                    name={field.name}
                    type="text"
                    placeholder={`Введите ${field.label.toLowerCase()}`}
                    required={field.required}
                    value={formData[field.name] || ''}
                    onChange={handleChange}
                />
            </div>
        );
    };

    return (
        <div className="catalog-form-wrapper">
            {error && <div className="error-message">{error}</div>}
            {activeMenu === 'degrees' || activeMenu === 'titles' || activeMenu === 'subjects' ? (
                <form className="catalog-form" onSubmit={handleSubmit}>
                    {formConfig.formFields.map(renderInput)}
                    <FormButton type="submit" disabled={loading}>
                        {loading ? 'Отправка...' : 'Добавить'}
                    </FormButton>
                </form>
            ) : activeMenu === 'jobs' ? (
                <form className="catalog-form" onSubmit={handleSubmit}>
                    {formConfig.formFields.map(renderInput)}
                    <FormButton type="submit" disabled={loading}>
                        {loading ? 'Отправка...' : 'Добавить'}
                    </FormButton>
                </form>
            ) : activeMenu === 'achievements' ? (
                <form className="catalog-form" onSubmit={handleSubmit}>
                    <div>
                        {renderInput(formConfig.formFields[0])}
                    </div>
                    <div>
                        {formConfig.formFields.slice(1).map((field) => (
                            <div key={field.name}>
                                {renderInput(field)}
                            </div>
                        ))}
                    </div>
                    <FormButton type="submit" disabled={loading}>
                        {loading ? 'Отправка...' : 'Добавить'}
                    </FormButton>
                </form>
            ) : null}
        </div>
    );
}

export default CatalogForm;
