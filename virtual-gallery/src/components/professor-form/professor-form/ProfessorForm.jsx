import './ProfessorForm.css';
import BackButton from "../back-button/BackButton.jsx";
import FormCard from "../../form/form-card/FormCard.jsx";
import InputField from "../../form/form-field/InputField.jsx";
import SelectField from "../../form/form-field/SelectField.jsx";
import NumberField from "../../form/form-field/NumberField.jsx";
import TextareaField from "../../form/form-field/TextareaField.jsx";
import PhotoUpload from "../photo-upload/PhotoUpload.jsx";
import FormButton from "../../form/form-button/FormButton.jsx";

const degreeOptions = [
    {value: "", label: "Выберите степень"},
    {value: "CANDIDATE_OF_SCIENCE", label: "Кандидат наук"},
    {value: "DOCTOR_OF_SCIENCE", label: "Доктор наук"}
];

const titleOptions = [
    {value: "", label: "Выберите звание"},
    {value: "ASSISTANT", label: "Ассистент"},
    {value: "ASSOCIATE_PROFESSOR", label: "Доцент"},
    {value: "PROFESSOR", label: "Профессор"}
];

const subjectOptions = [
    {value: "", label: "Выберите направление"},
    {value: "PHYSICS", label: "Физика"},
    {value: "MATHEMATICS", label: "Математика"},
    {value: "CHEMISTRY", label: "Химия"},
    {value: "BIOLOGY", label: "Биология"},
    {value: "ECONOMICS", label: "Экономика"}
];

function ProfessorForm() {
    return (
        <div className="professor-form-wrapper">
            <BackButton />
            <FormCard>
                <h1>Карточка нового профессора</h1>
                <p className="subtitle">Заполните информацию о профессоре</p>
                
                <div className="professor-content">
                    <div className="left-column">
                        <div className="section-card">
                            <h2>Персональные данные</h2>
                            <div className="form-row">
                                <InputField
                                    label="Фамилия"
                                    name="surname"
                                    type="text"
                                    placeholder="Введите фамилию"
                                    required={true}
                                />
                                <InputField
                                    label="Имя"
                                    name="name"
                                    type="text"
                                    placeholder="Введите имя"
                                    required={true}
                                />
                                <InputField
                                    label="Отчество"
                                    name="patronymic"
                                    type="text"
                                    placeholder="Введите отчество"
                                    required={true}
                                />
                            </div>
                            <div className="form-row">
                                <SelectField
                                    label="Пол"
                                    name="gender"
                                    options={[
                                        {value: "NOT_SELECTED", label: "Не указан"},
                                        {value: "MALE", label: "Мужской"},
                                        {value: "FEMALE", label: "Женский"}
                                    ]}
                                />
                                <NumberField
                                    label="Год рождения"
                                    name="yearOfBirth"
                                    type="number"
                                    placeholder="Год рождения"
                                />
                                <NumberField
                                    label="Год смерти"
                                    name="yearOfDeath"
                                    type="number"
                                    placeholder="Год смерти"
                                />
                            </div>
                        </div>

                        <div className="section-card">
                            <h2>Учёные данные</h2>
                            <div className="form-row">
                                <SelectField
                                    label="Учёная степень"
                                    name="degree"
                                    options={degreeOptions}
                                />
                                <SelectField
                                    label="Учёное звание"
                                    name="title"
                                    options={titleOptions}
                                />
                                <SelectField
                                    label="Научное направление"
                                    name="subject"
                                    options={subjectOptions}
                                />
                            </div>
                        </div>

                        <div className="section-card">
                            <h2>Биография</h2>
                            <TextareaField
                                label=""
                                name="biography"
                                placeholder="Введите краткую биографию профессора..."
                                rows={6}
                            />
                        </div>
                    </div>

                    <div className="right-column">
                        <PhotoUpload />
                    </div>
                </div>

                <div className="form-actions">
                    <FormButton type="submit">💾 Сохранить данные</FormButton>
                </div>
            </FormCard>
        </div>
    );
}

export default ProfessorForm;
