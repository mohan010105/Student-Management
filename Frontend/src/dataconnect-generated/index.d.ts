import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Course_Key {
  id: UUIDString;
  __typename?: 'Course_Key';
}

export interface Enrollment_Key {
  studentId: UUIDString;
  courseId: UUIDString;
  __typename?: 'Enrollment_Key';
}

export interface GetStudentProfileData {
  student?: {
    firstName: string;
    lastName: string;
    email?: string | null;
    studentId: string;
    enrollments_on_student: ({
      course: {
        courseCode: string;
        title: string;
      };
        academicYear: string;
        status?: string | null;
    })[];
  };
}

export interface Grade_Key {
  id: UUIDString;
  __typename?: 'Grade_Key';
}

export interface ListAllCoursesData {
  courses: ({
    id: UUIDString;
    courseCode: string;
    title: string;
    creditHours: number;
    department?: string | null;
  } & Course_Key)[];
}

export interface RecordGradeData {
  grade_insert: Grade_Key;
}

export interface RecordGradeVariables {
  enrollmentStudentId: UUIDString;
  enrollmentCourseId: UUIDString;
  score: string;
  dateRecorded: DateString;
}

export interface Student_Key {
  id: UUIDString;
  __typename?: 'Student_Key';
}

export interface UpdateStudentAddressData {
  student_update?: Student_Key | null;
}

export interface UpdateStudentAddressVariables {
  studentId: UUIDString;
  newAddress: string;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface ListAllCoursesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllCoursesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllCoursesData, undefined>;
  operationName: string;
}
export const listAllCoursesRef: ListAllCoursesRef;

export function listAllCourses(): QueryPromise<ListAllCoursesData, undefined>;
export function listAllCourses(dc: DataConnect): QueryPromise<ListAllCoursesData, undefined>;

interface GetStudentProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetStudentProfileData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetStudentProfileData, undefined>;
  operationName: string;
}
export const getStudentProfileRef: GetStudentProfileRef;

export function getStudentProfile(): QueryPromise<GetStudentProfileData, undefined>;
export function getStudentProfile(dc: DataConnect): QueryPromise<GetStudentProfileData, undefined>;

interface RecordGradeRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordGradeVariables): MutationRef<RecordGradeData, RecordGradeVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RecordGradeVariables): MutationRef<RecordGradeData, RecordGradeVariables>;
  operationName: string;
}
export const recordGradeRef: RecordGradeRef;

export function recordGrade(vars: RecordGradeVariables): MutationPromise<RecordGradeData, RecordGradeVariables>;
export function recordGrade(dc: DataConnect, vars: RecordGradeVariables): MutationPromise<RecordGradeData, RecordGradeVariables>;

interface UpdateStudentAddressRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateStudentAddressVariables): MutationRef<UpdateStudentAddressData, UpdateStudentAddressVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateStudentAddressVariables): MutationRef<UpdateStudentAddressData, UpdateStudentAddressVariables>;
  operationName: string;
}
export const updateStudentAddressRef: UpdateStudentAddressRef;

export function updateStudentAddress(vars: UpdateStudentAddressVariables): MutationPromise<UpdateStudentAddressData, UpdateStudentAddressVariables>;
export function updateStudentAddress(dc: DataConnect, vars: UpdateStudentAddressVariables): MutationPromise<UpdateStudentAddressData, UpdateStudentAddressVariables>;

