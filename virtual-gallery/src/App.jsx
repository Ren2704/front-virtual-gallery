import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import Login from './pages/login/Login';
import NewUser from './pages/newuser/NewUser';
import Catalog from './pages/catalogs/Catalog';
import SearchProfessor from './pages/search-professor/SearchProfessor';
import CreateProfessor from './pages/create-professor/CreateProfessor';
import ProfessorProfile from './pages/professor-profile/ProfessorProfile.jsx';
import Header from './components/header/Header';

function App() {
    return (
        <BrowserRouter>
            <div style={{ paddingTop: '120px' }}>
                <Routes>
                    <Route path="/" element={<Navigate to="/login" replace/>}/>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/new-user" element={
                        <>
                            <Header title="Создание пользователя" />
                            <NewUser />
                        </>
                    }/>
                    <Route path="/catalogs" element={
                        <>
                            <Header title="Справочники" />
                            <Catalog />
                        </>
                    }/>
                    <Route path="/search-professor" element={
                        <>
                            <Header title="Выдающиеся личности" />
                            <SearchProfessor />
                        </>
                    }/>
                    <Route path="/create-professor" element={
                        <>
                            <Header title="Создание сотрудника" />
                            <CreateProfessor />
                        </>
                    }/>
                    <Route path="/professor-profile/:id" element={
                        <>
                            <Header title="Профиль сотрудника" />
                            <ProfessorProfile />
                        </>
                    }/>
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
