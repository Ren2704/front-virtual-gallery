export const UserCreateRequest = (data) => ({ ...data });
export const UserUpdateRequest = (data) => ({ ...data });
export const UserResponse = (data) => ({
  id: data.id,
  username: data.username,
  email: data.email,
  role: data.role,
  createdAt: data.createdAt,
});

export const AcademicDegreeCreateRequest = (data) => ({
  name: data.name,
  shortName: data.shortName,
});
export const AcademicDegreeUpdateRequest = (data) => ({
  ...AcademicDegreeCreateRequest(data),
  isDeleted: data.isDeleted,
});
export const AcademicDegreeResponse = (data) => ({
  id: data.id,
  name: data.name,
  shortName: data.shortName,
  isDeleted: data.isDeleted,
});

export const AcademicTitleCreateRequest = (data) => ({
  name: data.name,
  shortName: data.shortName,
});
export const AcademicTitleUpdateRequest = (data) => ({
  ...AcademicTitleCreateRequest(data),
  isDeleted: data.isDeleted,
});
export const AcademicTitleResponse = (data) => ({
  id: data.id,
  name: data.name,
  shortName: data.shortName,
  isDeleted: data.isDeleted,
});

export const EducationSubjectCreateRequest = (data) => ({
  name: data.name,
  shortName: data.shortName,
});
export const EducationSubjectUpdateRequest = (data) => ({
  ...EducationSubjectCreateRequest(data),
  isDeleted: data.isDeleted,
});
export const EducationSubjectResponse = (data) => ({
  id: data.id,
  name: data.name,
  shortName: data.shortName,
  isDeleted: data.isDeleted,
});

export const JobTitleCreateRequest = (data) => ({
  name: data.name,
});
export const JobTitleUpdateRequest = (data) => ({
  ...JobTitleCreateRequest(data),
  isDeleted: data.isDeleted,
});
export const JobTitleResponse = (data) => ({
  id: data.id,
  name: data.name,
  isDeleted: data.isDeleted,
});

export const OutstandingPersonCreateRequest = (data) => ({
  name: data.name,
  surname: data.surname,
  patronymic: data.patronymic,
  gender: data.gender,
  yearOfBirth: data.yearOfBirth,
  academicDegreeId: data.academicDegreeId,
  academicTitleId: data.academicTitleId,
  educationSubjectId: data.educationSubjectId,
});
export const OutstandingPersonUpdateRequest = (data) => ({
  ...OutstandingPersonCreateRequest(data),
  isDeleted: data.isDeleted,
});
export const OutstandingPersonResponse = (data) => ({
  id: data.id,
  name: data.name,
  surname: data.surname,
  patronymic: data.patronymic,
  gender: data.gender,
  yearOfBirth: data.yearOfBirth,
  academicDegree: data.academicDegree,
  academicTitle: data.academicTitle,
  educationSubject: data.educationSubject,
  isDeleted: data.isDeleted,
});

export const AchievementCreateRequest = (data) => ({
  title: data.title,
  year: data.year,
  description: data.description,
  personId: data.personId,
});
export const AchievementUpdateRequest = (data) => ({
  ...AchievementCreateRequest(data),
  isDeleted: data.isDeleted,
});
export const AchievementResponse = (data) => ({
  id: data.id,
  title: data.title,
  year: data.year,
  description: data.description,
  isDeleted: data.isDeleted,
});

export const PersonJobCreateRequest = (data) => ({
  personId: data.personId,
  jobTitleId: data.jobTitleId,
  startDate: data.startDate,
  endDate: data.endDate,
  isCurrent: data.isCurrent,
});
export const PersonJobUpdateRequest = (data) => ({
  ...PersonJobCreateRequest(data),
  isDeleted: data.isDeleted,
});
export const PersonJobResponse = (data) => ({
  id: data.id,
  personId: data.personId,
  jobTitle: data.jobTitle,
  startDate: data.startDate,
  endDate: data.endDate,
  isCurrent: data.isCurrent,
  isDeleted: data.isDeleted,
});

export const PersonSliceResponse = (data) => ({
  content: data.content.map(OutstandingPersonResponse),
  page: data.page,
  size: data.size,
  hasNext: data.hasNext,
});
