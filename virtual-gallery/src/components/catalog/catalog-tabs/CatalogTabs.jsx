import './CatalogTabs.css';

function CatalogTabs({ activeTab, onTabChange }) {
    return (
        <div className="tabs">
            <button 
                className={`tab ${activeTab === 'active' ? 'active' : ''}`}
                onClick={() => onTabChange('active')}
            >
                Активные
            </button>
            <button 
                className={`tab ${activeTab === 'deleted' ? 'active' : ''}`}
                onClick={() => onTabChange('deleted')}
            >
                Удалённые
            </button>
        </div>
    );
}

export default CatalogTabs;
