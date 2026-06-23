import { useState } from 'react';
import Background from "../../components/background/Background.jsx";
import CatalogTabs from "../../components/catalog/catalog-tabs/CatalogTabs.jsx";
import CatalogTable from "../../components/catalog/catalog-table/CatalogTable.jsx";
import MenuButton from "../../components/buttons/menu-button/MenuButton.jsx";
import { CATALOG_ITEMS } from "../../constants/catalogs.js";
import CatalogForm from "../../components/catalog/catalog-form/CatalogForm.jsx";
import Card from "../../components/catalog/card/Card.jsx";
import './Catalog.css';

function Catalog() {
    const [activeMenu, setActiveMenu] = useState('degrees');
    const [activeTab, setActiveTab] = useState('active');

    const handleFormSuccess = () => {};

    return (
        <Background>
            <div className="catalog-page">
                <nav className="sidebar">
                    <h2>Справочники</h2>

                    {CATALOG_ITEMS.map((item) => (
                        <MenuButton
                            key={item.value}
                            label={item.label}
                            isActive={activeMenu === item.value}
                            onClick={() => setActiveMenu(item.value)}
                        />
                    ))}
                </nav>

                <main className="content">
                    <Card title="Управление справочником">
                        <CatalogForm activeMenu={activeMenu} onRefresh={handleFormSuccess} />
                    </Card>
                    <Card className="flex-card">
                        <CatalogTabs activeTab={activeTab} onTabChange={setActiveTab} />
                        <CatalogTable activeMenu={activeMenu} activeTab={activeTab} />
                    </Card>
                </main>
            </div>
        </Background>
    );
}

export default Catalog;
