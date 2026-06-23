import './ProfessorCard.css';
import ActionButtons from '../buttons/action-buttons/ActionButtons';
import { BUTTON_LABELS } from '../../constants/catalog-fields';

function ProfessorCard({ name, patronymic, surname, avatarUrl, mode = 'edit-delete' }) {
    return (
        <div className="professor-card">
            <img src={avatarUrl || 'https://cdn-icons-png.flaticon.com/512/6997/6997662.png'} alt={surname} />
            
            <div className="info">
                <h3>{surname}</h3>
                <p>{name} {patronymic}</p>
            </div>

            <div className="actions">
                {mode === 'edit-delete' && (
                    <>
                        <ActionButtons className="edit-btn" onClick={() => {}}>
                            {BUTTON_LABELS.edit}
                        </ActionButtons>
                        <ActionButtons className="delete-btn" onClick={() => {}}>
                            {BUTTON_LABELS.delete}
                        </ActionButtons>
                    </>
                )}
                {mode === 'recover' && (
                    <ActionButtons className="recover-btn" onClick={() => {}}>
                        {BUTTON_LABELS.recover}
                    </ActionButtons>
                )}
            </div>
        </div>
    );
}

export default ProfessorCard;
