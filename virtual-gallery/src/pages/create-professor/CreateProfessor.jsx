import Background from "../../components/background/Background.jsx";
import ProfessorForm from "../../components/professor-form/professor-form/ProfessorForm.jsx";

function CreateProfessor() {
    return (
        <Background>
            <div className="create-professor-page">
                <ProfessorForm />
            </div>
        </Background>
    );
}

export default CreateProfessor;
