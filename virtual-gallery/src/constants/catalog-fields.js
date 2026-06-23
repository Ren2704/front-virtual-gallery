export const CATALOG_FIELDS = {
    degrees: {
        formFields: [
            { label: 'Название', name: 'name', type: 'input', required: true },
            { label: 'Сокращение', name: 'shortName', type: 'input', required: true }
        ],
        tableColumns: ['Название', 'Сокращение', 'Действия']
    },
    titles: {
        formFields: [
            { label: 'Название', name: 'name', type: 'input', required: true },
            { label: 'Сокращение', name: 'shortName', type: 'input', required: true }
        ],
        tableColumns: ['Название', 'Сокращение', 'Действия']
    },
    subjects: {
        formFields: [
            { label: 'Название', name: 'name', type: 'input', required: true },
            { label: 'Сокращение', name: 'shortName', type: 'input', required: true }
        ],
        tableColumns: ['Название', 'Сокращение', 'Действия']
    },
    jobs: {
        formFields: [
            { label: 'Название', name: 'name', type: 'input', required: true }
        ],
        tableColumns: ['Название', 'Действия']
    },
    achievements: {
        formFields: [
            { label: 'Описание', name: 'description', type: 'textarea', required: true },
            { label: 'Название', name: 'title', type: 'input', required: true },
            { label: 'Год', name: 'year', type: 'number', required: true }
        ],
        tableColumns: ['Название', 'Описание', 'Год', 'Действия']
    }
};

export const BUTTON_LABELS = {
    edit: 'Изменить',
    delete: 'Удалить',
    recover: 'Восстановить'
};
