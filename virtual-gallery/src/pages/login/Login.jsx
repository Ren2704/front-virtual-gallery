import Background from "../../components/background/Background.jsx";
import FormCard from "../../components/form/form-card/FormCard.jsx";
import InputField from "../../components/form/form-field/InputField.jsx";
import FormButton from "../../components/form/form-button/FormButton.jsx";

function Login() {
    return (
        <Background>
            <FormCard>
                <h1>Вход в систему</h1>
                <p className="subtitle">Введите логин и пароль</p>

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

                    <FormButton type="submit">Войти</FormButton>
                </form>
            </FormCard>
        </Background>
    );
}

export default Login;
