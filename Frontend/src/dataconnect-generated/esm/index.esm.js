import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'frontend',
  location: 'us-east4'
};

export const listAllCoursesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllCourses');
}
listAllCoursesRef.operationName = 'ListAllCourses';

export function listAllCourses(dc) {
  return executeQuery(listAllCoursesRef(dc));
}

export const getStudentProfileRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentProfile');
}
getStudentProfileRef.operationName = 'GetStudentProfile';

export function getStudentProfile(dc) {
  return executeQuery(getStudentProfileRef(dc));
}

export const recordGradeRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordGrade', inputVars);
}
recordGradeRef.operationName = 'RecordGrade';

export function recordGrade(dcOrVars, vars) {
  return executeMutation(recordGradeRef(dcOrVars, vars));
}

export const updateStudentAddressRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateStudentAddress', inputVars);
}
updateStudentAddressRef.operationName = 'UpdateStudentAddress';

export function updateStudentAddress(dcOrVars, vars) {
  return executeMutation(updateStudentAddressRef(dcOrVars, vars));
}

