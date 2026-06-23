import './TimelineItem.css';

function TimelineItem({position, period}) {
    return (
        <div className="timeline-item-modern">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
                <strong>{position}</strong>
                <p>{period}</p>
            </div>
        </div>
    );
}

export default TimelineItem;
