import Background from "../../components/background/Background.jsx";
import FormCard from "../../components/form/form-card/FormCard.jsx";
import InputField from "../../components/form/form-field/InputField.jsx";
import SelectField from "../../components/form/form-field/SelectField.jsx";
import FormButton from "../../components/form/form-button/FormButton.jsx";

function NewUser() {
    return (
        <Background>
            <FormCard>
                <h1>Новый пользователь</h1>
                <p className="subtitle">Создайте новую учётную запись</p>
                <form>
                    <InputField
                        label="Логин"
                        name="login"
                        type="text"
                        placeholder="Введите логин"
                        required={true}
                    />
                    <InputField
                        label="Пароль"
                        name="password"
                        type="password"
                        placeholder="Введите пароль"
                        required={true}
                    />
                    <InputField
                        label="Повторите пароль"
                        name="confirmPassword"
                        type="password"
                        placeholder="Повторите пароль"
                        required={true}
                    />

                    <SelectField
                        label="Роль"
                        name="role"
                        required={true}
                        options={[
                            {value: "EDITOR", label: "Editor"},
                            {value: "ADMIN", label: "Admin"}
                        ]}
                    />

                    <FormButton type="submit">Создать пользователя</FormButton>
                </form>
            </FormCard>
        </Background>
    );
}

export default NewUser;
