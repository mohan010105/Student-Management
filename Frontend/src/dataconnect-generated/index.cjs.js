const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'frontend',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const listAllCoursesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListAllCourses');
}
listAllCoursesRef.operationName = 'ListAllCourses';
exports.listAllCoursesRef = listAllCoursesRef;

exports.listAllCourses = function listAllCourses(dc) {
  return executeQuery(listAllCoursesRef(dc));
};

const getStudentProfileRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentProfile');
}
getStudentProfileRef.operationName = 'GetStudentProfile';
exports.getStudentProfileRef = getStudentProfileRef;

exports.getStudentProfile = function getStudentProfile(dc) {
  return executeQuery(getStudentProfileRef(dc));
};

const recordGradeRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordGrade', inputVars);
}
recordGradeRef.operationName = 'RecordGrade';
exports.recordGradeRef = recordGradeRef;

exports.recordGrade = function recordGrade(dcOrVars, vars) {
  return executeMutation(recordGradeRef(dcOrVars, vars));
};

const updateStudentAddressRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateStudentAddress', inputVars);
}
updateStudentAddressRef.operationName = 'UpdateStudentAddress';
exports.updateStudentAddressRef = updateStudentAddressRef;

exports.updateStudentAddress = function updateStudentAddress(dcOrVars, vars) {
  return executeMutation(updateStudentAddressRef(dcOrVars, vars));
};
