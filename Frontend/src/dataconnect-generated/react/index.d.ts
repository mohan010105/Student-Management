import { ListAllCoursesData, GetStudentProfileData, RecordGradeData, RecordGradeVariables, UpdateStudentAddressData, UpdateStudentAddressVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useListAllCourses(options?: useDataConnectQueryOptions<ListAllCoursesData>): UseDataConnectQueryResult<ListAllCoursesData, undefined>;
export function useListAllCourses(dc: DataConnect, options?: useDataConnectQueryOptions<ListAllCoursesData>): UseDataConnectQueryResult<ListAllCoursesData, undefined>;

export function useGetStudentProfile(options?: useDataConnectQueryOptions<GetStudentProfileData>): UseDataConnectQueryResult<GetStudentProfileData, undefined>;
export function useGetStudentProfile(dc: DataConnect, options?: useDataConnectQueryOptions<GetStudentProfileData>): UseDataConnectQueryResult<GetStudentProfileData, undefined>;

export function useRecordGrade(options?: useDataConnectMutationOptions<RecordGradeData, FirebaseError, RecordGradeVariables>): UseDataConnectMutationResult<RecordGradeData, RecordGradeVariables>;
export function useRecordGrade(dc: DataConnect, options?: useDataConnectMutationOptions<RecordGradeData, FirebaseError, RecordGradeVariables>): UseDataConnectMutationResult<RecordGradeData, RecordGradeVariables>;

export function useUpdateStudentAddress(options?: useDataConnectMutationOptions<UpdateStudentAddressData, FirebaseError, UpdateStudentAddressVariables>): UseDataConnectMutationResult<UpdateStudentAddressData, UpdateStudentAddressVariables>;
export function useUpdateStudentAddress(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateStudentAddressData, FirebaseError, UpdateStudentAddressVariables>): UseDataConnectMutationResult<UpdateStudentAddressData, UpdateStudentAddressVariables>;
