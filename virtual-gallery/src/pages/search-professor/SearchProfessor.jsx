import { useState, useEffect } from 'react';
import './SearchProfessor.css';
import Background from "../../components/background/Background.jsx";
import ProfessorCard from '../../components/professor-card/ProfessorCard';
import FormButton from '../../components/form/form-button/FormButton.jsx';
import SearchField from '../../components/search-professor/SearchField.jsx';
import CatalogTabs from '../../components/catalog/catalog-tabs/CatalogTabs';
import { api } from '../../services/api.js';

function SearchProfessor() {
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [photo, setPhoto] = useState(null);
    const [activeTab, setActiveTab] = useState('active');
    const [professors, setProfessors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPhoto(URL.createObjectURL(file));
        }
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    useEffect(() => {
        const fetchProfessors = async () => {
            setLoading(true);
            setError(null);
            try {
                let response;
                if (activeTab === 'active') {
                    response = await api.outstandingPeople.getAll(0, 10);
                } else {
                    response = await api.outstandingPeople.getAllDeleted(0, 10);
                }
                setProfessors(response.data?.content || []);
            } catch (err) {
                setError('Ошибка при загрузке данных');
                console.error('Error fetching professors:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchProfessors();
    }, [activeTab]);

    const handleSearch = async () => {
        setLoading(true);
        setError(null);
        try {
            let response;
            if (name && surname) {
                response = await api.outstandingPeople.getByIdAndSurname(name, surname, 0, 10);
            } else if (name) {
                response = await api.outstandingPeople.getByName(name, 0, 10);
            } else if (surname) {
                response = await api.outstandingPeople.getBySurname(surname, 0, 10);
            } else {
                response = await api.outstandingPeople.getAll(0, 10);
            }
            setProfessors(response.data?.content || []);
        } catch (err) {
            setError('Ошибка при выполнении поиска');
            console.error('Error during search:', err);
        } finally {
            setLoading(false);
        }
    };

    const filteredProfessors = activeTab === 'active' 
        ? professors 
        : professors.filter(p => p.isDeleted);

    if (loading) {
        return (
            <Background>
                <div className="container">
                    <div className="loading">Загрузка данных...</div>
                </div>
            </Background>
        );
    }

    return (
        <Background>
            <div className="container">
                <div className="search-header">
                    <div className="title-block">
                        <h1>Выдающиеся личности</h1>
                    </div>
                    <FormButton>
                        + Добавить профессора
                    </FormButton>
                </div>

                <div className="search-panel">
                    <SearchField
                        label="Введите имя"
                        type="text"
                        placeholder="Имя"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <SearchField
                        label="Введите фамилию"
                        type="text"
                        placeholder="Фамилия"
                        value={surname}
                        onChange={(e) => setSurname(e.target.value)}
                    />

                    <SearchField
                        label="Загрузить фото"
                        type="file"
                        isPhotoInput={true}
                        onChange={handlePhotoChange}
                    />
                </div>

                <FormButton onClick={handleSearch}>Поиск</FormButton>

                {error && <div className="error">{error}</div>}

                <CatalogTabs activeTab={activeTab} onTabChange={handleTabChange} />

                <div className="cards">
                    {filteredProfessors.length > 0 ? (
                        filteredProfessors.map((professor) => (
                            <ProfessorCard
                                key={professor.id}
                                name={professor.name}
                                patronymic={professor.patronymic}
                                surname={professor.surname}
                                avatarUrl={null}
                                mode={activeTab === 'active' ? 'edit-delete' : 'recover'}
                            />
                        ))
                    ) : (
                        <div className="no-results">
                            {activeTab === 'active' ? 'Нет данных' : 'Нет удалённых данных'}
                        </div>
                    )}
                </div>

                <div className="pagination">
                    <button className="page-btn active">‹</button>
                    <button className="page-btn">›</button>
                </div>
            </div>
        </Background>
    );
}

export default SearchProfessor;
