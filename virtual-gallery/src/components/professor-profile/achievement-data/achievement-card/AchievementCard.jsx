import './AchievementCard.css';

function AchievementCard({title, description}) {
    return (
        <div className="achievement-card">
            <strong>{title}</strong>
            <p>{description}</p>
        </div>
    );
}

export default AchievementCard;
