export interface APIResponse<T> {
  message: string | null;
  data: T[];
}

export interface BesSectionParams {
  schoolYear: string;
  sectionID?: number | null;
  programLevel?: string | null;
  yearOrGradeLevel?: string | null;
  status?: boolean | null;
}

export interface BesSectionResponse {
  sectionID: number;
  sectionName: string;
  programLevel: string;
  yearOrGradeLevel: string;
  curriculumProgramLevel: string;
  gradeLevel: string;
  adviserID: string | null;
  adviserName: string | null;
  status: boolean;
  isAdvanced: boolean | null;
  assignedSubjects: number;
}

export interface BesCurriculumParams {
  programID?: string | null;
  programLevel?: string | null;
}

export interface BesCurriculumResponse {
  programID: string;
  programTitle: string;
  courseCode: string;
  major: string;
  abbreviatedMajor: string | null;
  programLevel: string;
  version: string;
  statusCode: string;
  subjects: number;
}

export interface BesCurriculumSubjectParams {
  programID?: string | null;
  yearLevel?: string | null;
  // sectionID?: number | null;
  // schoolYear?: string | null;
}

export interface BesCurriculumSubjectResponse {
  subjectRecordID: number;
  programID: string;
  yearLevel: string;
  term: string;
  subjectID: string;
  subjectTitle: string;
  lecUnits: string;
  labUnits: string;
  gradingSystemID: number;
  systemCode: string;
  periodRows: number;
  canAssign: boolean;
  note: string | null;
  isAssigned: boolean;
  areaID: number;
  areaName: string;
}

export interface BesSectionSubjectParams {
  id?: number | null;
  schoolYear?: string | null;
  sectionID?: number | null;
  subjectRecordID?: number | null;
  programID?: string | null;
}

export interface BesSectionSubjectResponse {
  id: number;
  schoolYear: string;
  sem: number;
  term: number;
  sectionID: number;
  sectionName: string;
  yearOrGradeLevel: string;
  subjectRecordID: number;
  programID: string;
  subjectID: string;
  subjectTitle: string;
  lecUnits: string;
  labUnits: string;
  areaID: number;
  areaName: string;
  facultyLoads: number;
}
