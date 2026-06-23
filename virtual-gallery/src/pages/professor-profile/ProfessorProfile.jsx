import Background from "../../components/background/Background.jsx";
import BackButton from "../../components/professor-form/back-button/BackButton.jsx";
import ActionButtons from "../../components/buttons/action-buttons/ActionButtons.jsx";

import InformationCard from "../../components/professor-profile/information-card/InformationCard.jsx";
import DetailRow from "../../components/professor-profile/basic-information/detail-row/DetailRow.jsx";
import EditButton from "../../components/professor-profile/profile-button/EditButton.jsx";
import AcademicDataCard from "../../components/professor-profile/academic-data/academic-data-card/AcademicDataCard.jsx";
import TimelineItem from "../../components/professor-profile/career-data/timeline-item/TimelineItem.jsx";
import AchievementCard from "../../components/professor-profile/achievement-data/achievement-card/AchievementCard.jsx";
import './ProfessorProfile.css';

function ProfessorProfile() {

    const name = "Иванов";
    const surname = "Иван";
    const patronymic = "Иванович";
    const gender = "Мужской";
    const yearOfBirth = 1975;
    const biography = "Российский учёный, специалист в области искусственного интеллекта, машинного обучения и анализа данных.\n" +
        "                                    Автор более 150 научных работ, руководитель лаборатории «Интеллектуальные системы».\n" +
        "                                    Лауреат премии Президента РФ в области науки и инноваций для молодых учёных. Читает лекции в ведущих университетах страны,\n" +
        "                                    член диссертационного совета по информатике и вычислительной технике.";

    const academicDegreeName = "ДОКТОР";
    const academicTitleName = "ПРОФЕССОР";
    const educationSubjectName = "ФИЗИКА И МАТЕМАТИКА";
    const academicDegreeShortName = "д-р.";
    const academicTitleShortName = "проф.";
    const educationSubjectShortName = "физ.-мат.";

    const jobTitleName = "профессор";
    const jobTitleStartYear = 2015;
    const jobTitleEndDate = 2012;

    const achievemenTitle = "Государственная премия РФ";
    const achievemenDescription = "За выдающиеся исследования в области машинного обучения";
    const achievemenYear = 2013;


    return (
        <Background>
            <div className="page">
                <div className="profile-header">
                    <BackButton />
                    <div>
                        <h1>Профиль сотрудника</h1>
                        <p>Полная информация о научном сотруднике</p>
                    </div>
                    <div className="header-actions">
                        <ActionButtons className="delete-btn">🗑 Удалить</ActionButtons>
                    </div>
                </div>

                <InformationCard title="👤 Основная информация">
                    <div className="profile-top">
                        <div className="avatar-section">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/6997/6997662.png"
                                alt="Фото сотрудника"
                            />
                            <button className="change-photo-btn">Изменить фото</button>
                        </div>
                        <div className="profile-info">
                            <h2>{name} {surname} {patronymic}</h2>

                            <div className="details-list">
                                <DetailRow label = "Пол:" value = {gender}></DetailRow>
                                <DetailRow label = "Дата рождения:" value = {yearOfBirth + " г."}></DetailRow>
                            </div>

                            <div className="bio-section">
                                <strong>📖 Биография</strong>
                                <div className="bio-text">{biography}</div>
                            </div>

                            <EditButton>Изменить персональные данные</EditButton>
                        </div>
                    </div>
                </InformationCard>

                <InformationCard title="Академические данные">
                    <div className="academic-grid">
                        <AcademicDataCard label="Учёное звание" value={academicTitleName.toUpperCase()} shortLabel={academicTitleShortName.toLowerCase()}/>
                        <AcademicDataCard label="Учёная степень" value={academicDegreeName.toUpperCase()} shortLabel={academicDegreeShortName.toLowerCase()}/>
                        <AcademicDataCard label="Научное направление" value={educationSubjectName.toUpperCase()} shortLabel={educationSubjectShortName.toLowerCase()}/>
                    </div>

                    <EditButton>Изменить академические данные</EditButton>
                </InformationCard>

                <InformationCard title="Карьера">
                    <div className="current-job-card">
                        <div>
                            <div className="job-title">{jobTitleName.toUpperCase()}</div>
                            <div className="job-period">{jobTitleStartYear} — настоящее время</div>
                        </div>
                        <span className="badge">● Текущая должность</span>
                    </div>
                    <div className="timeline-modern">
                        <TimelineItem position={jobTitleName.toUpperCase()} period={jobTitleStartYear + " — " + jobTitleEndDate}></TimelineItem>
                        <TimelineItem position={jobTitleName.toUpperCase()} period={jobTitleStartYear + " — " + jobTitleEndDate}></TimelineItem>
                        <TimelineItem position={jobTitleName.toUpperCase()} period={jobTitleStartYear + " — " + jobTitleEndDate}></TimelineItem>
                    </div>
                    <div className="button-group">
                        <EditButton>Изменить данные</EditButton>
                        <EditButton>Добавить данные</EditButton>
                    </div>
                </InformationCard>

                <InformationCard title="Достижения">
                    <AchievementCard
                        title={achievemenTitle}
                        description={achievemenYear + " — " + achievemenDescription}
                    />
                    <AchievementCard
                        title={achievemenTitle}
                        description={achievemenYear + " — " + achievemenDescription}
                    />
                    <AchievementCard
                        title={achievemenTitle}
                        description={achievemenYear + " — " + achievemenDescription}
                    />
                    <AchievementCard
                        title={achievemenTitle}
                        description={achievemenYear + " — " + achievemenDescription}
                    />
                    <div className="button-group">
                        <EditButton>Изменить данные</EditButton>
                        <EditButton>Добавить данные</EditButton>
                    </div>
                </InformationCard>
            </div>
        </Background>
    );
}

export default ProfessorProfile;
