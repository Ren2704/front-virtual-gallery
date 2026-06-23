import { useState, useEffect } from 'react';
import './CatalogTable.css';
import ActionButtons from "../../buttons/action-buttons/ActionButtons.jsx";
import { CATALOG_FIELDS, BUTTON_LABELS } from "../../../constants/catalog-fields.js";
import { api } from "../../../services/api.js";

function CatalogTable({ activeMenu, activeTab }) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const tableConfig = CATALOG_FIELDS[activeMenu];
    const tableColumns = tableConfig?.tableColumns || ['Название', 'Сокращение', 'Действия'];

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                let response;
                switch (activeMenu) {
                    case 'degrees':
                        response = activeTab === 'active'
                            ? await api.academicDegrees.getAll()
                            : await api.academicDegrees.getAllDeleted();
                        break;
                    case 'titles':
                        response = activeTab === 'active'
                            ? await api.academicTitles.getAll()
                            : await api.academicTitles.getAllDeleted();
                        break;
                    case 'subjects':
                        response = activeTab === 'active'
                            ? await api.educationSubjects.getAll()
                            : await api.educationSubjects.getAllDeleted();
                        break;
                    case 'jobs':
                        response = activeTab === 'active'
                            ? await api.jobTitles.getAll()
                            : await api.jobTitles.getAllDeleted();
                        break;
                    case 'achievements':
                        response = activeTab === 'active'
                            ? await api.achievements.getAll()
                            : await api.achievements.getAllDeleted();
                        break;
                    default:
                        response = { data: [] };
                }
                setData(response.data || []);
            } catch (err) {
                setError('Ошибка при загрузке данных');
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [activeMenu, activeTab]);

    const formatData = () => {
        if (!data.length) return [];
        return data.map((item) => {
            switch (activeMenu) {
                case 'degrees':
                case 'titles':
                case 'subjects':
                    return {
                        name: item.name,
                        shortName: item.shortName,
                        description: item.description || '',
                        year: item.year || '',
                        id: item.id,
                        isDeleted: item.isDeleted
                    };
                case 'jobs':
                    return {
                        name: item.name,
                        shortName: '',
                        description: item.description || '',
                        year: item.year || '',
                        id: item.id,
                        isDeleted: item.isDeleted
                    };
                case 'achievements':
                    return {
                        name: item.title,
                        shortName: item.year ? String(item.year) : '',
                        description: item.description || '',
                        year: item.year || '',
                        id: item.id,
                        isDeleted: item.isDeleted
                    };
                default:
                    return item;
            }
        });
    };

    const formattedData = formatData();
    const hasRecover = activeTab === 'deleted';

    if (loading) {
        return <div className="loading">Загрузка данных...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <div className="table-wrapper">
            <h2>{activeTab === 'deleted' ? 'Удалённые записи' : 'Активные записи'}</h2>

            <div className="table-scroll">
                <table>
                    <thead>
                        <tr>
                            {tableColumns.map((col, index) => (
                                <th key={index}>{col}</th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {formattedData.length > 0 ? (
                            formattedData.map((row, rowIndex) => (
                                <tr key={rowIndex}>
                                    {tableColumns.map((col, colIndex) => (
                                        <td key={colIndex} data-label={col}>
                                            {col === 'Название' && row.name}
                                            {col === 'Сокращение' && row.shortName}
                                            {col === 'Описание' && row.description}
                                            {col === 'Год' && row.year}
                                            {col === 'Действия' && (
                                                !hasRecover ? (
                                                    <>
                                                        <ActionButtons className="edit-btn" onClick={() => {}}>
                                                            {BUTTON_LABELS.edit}
                                                        </ActionButtons>
                                                        <ActionButtons className="delete-btn" onClick={() => {}}>
                                                            {BUTTON_LABELS.delete}
                                                        </ActionButtons>
                                                    </>
                                                ) : (
                                                    <ActionButtons className="recover-btn" onClick={() => {}}>
                                                        {BUTTON_LABELS.recover}
                                                    </ActionButtons>
                                                )
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={tableColumns.length} className="empty-state">
                                    {activeTab === 'deleted' ? 'Нет удалённых записей' : 'Нет данных'}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default CatalogTable;
