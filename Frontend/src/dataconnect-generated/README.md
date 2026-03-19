# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListAllCourses*](#listallcourses)
  - [*GetStudentProfile*](#getstudentprofile)
- [**Mutations**](#mutations)
  - [*RecordGrade*](#recordgrade)
  - [*UpdateStudentAddress*](#updatestudentaddress)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListAllCourses
You can execute the `ListAllCourses` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAllCourses(): QueryPromise<ListAllCoursesData, undefined>;

interface ListAllCoursesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllCoursesData, undefined>;
}
export const listAllCoursesRef: ListAllCoursesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAllCourses(dc: DataConnect): QueryPromise<ListAllCoursesData, undefined>;

interface ListAllCoursesRef {
  ...
  (dc: DataConnect): QueryRef<ListAllCoursesData, undefined>;
}
export const listAllCoursesRef: ListAllCoursesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAllCoursesRef:
```typescript
const name = listAllCoursesRef.operationName;
console.log(name);
```

### Variables
The `ListAllCourses` query has no variables.
### Return Type
Recall that executing the `ListAllCourses` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAllCoursesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAllCoursesData {
  courses: ({
    id: UUIDString;
    courseCode: string;
    title: string;
    creditHours: number;
    department?: string | null;
  } & Course_Key)[];
}
```
### Using `ListAllCourses`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAllCourses } from '@dataconnect/generated';


// Call the `listAllCourses()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAllCourses();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAllCourses(dataConnect);

console.log(data.courses);

// Or, you can use the `Promise` API.
listAllCourses().then((response) => {
  const data = response.data;
  console.log(data.courses);
});
```

### Using `ListAllCourses`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAllCoursesRef } from '@dataconnect/generated';


// Call the `listAllCoursesRef()` function to get a reference to the query.
const ref = listAllCoursesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAllCoursesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.courses);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.courses);
});
```

## GetStudentProfile
You can execute the `GetStudentProfile` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getStudentProfile(): QueryPromise<GetStudentProfileData, undefined>;

interface GetStudentProfileRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetStudentProfileData, undefined>;
}
export const getStudentProfileRef: GetStudentProfileRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getStudentProfile(dc: DataConnect): QueryPromise<GetStudentProfileData, undefined>;

interface GetStudentProfileRef {
  ...
  (dc: DataConnect): QueryRef<GetStudentProfileData, undefined>;
}
export const getStudentProfileRef: GetStudentProfileRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getStudentProfileRef:
```typescript
const name = getStudentProfileRef.operationName;
console.log(name);
```

### Variables
The `GetStudentProfile` query has no variables.
### Return Type
Recall that executing the `GetStudentProfile` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetStudentProfileData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetStudentProfile`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getStudentProfile } from '@dataconnect/generated';


// Call the `getStudentProfile()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getStudentProfile();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getStudentProfile(dataConnect);

console.log(data.student);

// Or, you can use the `Promise` API.
getStudentProfile().then((response) => {
  const data = response.data;
  console.log(data.student);
});
```

### Using `GetStudentProfile`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getStudentProfileRef } from '@dataconnect/generated';


// Call the `getStudentProfileRef()` function to get a reference to the query.
const ref = getStudentProfileRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getStudentProfileRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.student);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.student);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## RecordGrade
You can execute the `RecordGrade` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
recordGrade(vars: RecordGradeVariables): MutationPromise<RecordGradeData, RecordGradeVariables>;

interface RecordGradeRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordGradeVariables): MutationRef<RecordGradeData, RecordGradeVariables>;
}
export const recordGradeRef: RecordGradeRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
recordGrade(dc: DataConnect, vars: RecordGradeVariables): MutationPromise<RecordGradeData, RecordGradeVariables>;

interface RecordGradeRef {
  ...
  (dc: DataConnect, vars: RecordGradeVariables): MutationRef<RecordGradeData, RecordGradeVariables>;
}
export const recordGradeRef: RecordGradeRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the recordGradeRef:
```typescript
const name = recordGradeRef.operationName;
console.log(name);
```

### Variables
The `RecordGrade` mutation requires an argument of type `RecordGradeVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RecordGradeVariables {
  enrollmentStudentId: UUIDString;
  enrollmentCourseId: UUIDString;
  score: string;
  dateRecorded: DateString;
}
```
### Return Type
Recall that executing the `RecordGrade` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RecordGradeData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RecordGradeData {
  grade_insert: Grade_Key;
}
```
### Using `RecordGrade`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, recordGrade, RecordGradeVariables } from '@dataconnect/generated';

// The `RecordGrade` mutation requires an argument of type `RecordGradeVariables`:
const recordGradeVars: RecordGradeVariables = {
  enrollmentStudentId: ..., 
  enrollmentCourseId: ..., 
  score: ..., 
  dateRecorded: ..., 
};

// Call the `recordGrade()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await recordGrade(recordGradeVars);
// Variables can be defined inline as well.
const { data } = await recordGrade({ enrollmentStudentId: ..., enrollmentCourseId: ..., score: ..., dateRecorded: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await recordGrade(dataConnect, recordGradeVars);

console.log(data.grade_insert);

// Or, you can use the `Promise` API.
recordGrade(recordGradeVars).then((response) => {
  const data = response.data;
  console.log(data.grade_insert);
});
```

### Using `RecordGrade`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, recordGradeRef, RecordGradeVariables } from '@dataconnect/generated';

// The `RecordGrade` mutation requires an argument of type `RecordGradeVariables`:
const recordGradeVars: RecordGradeVariables = {
  enrollmentStudentId: ..., 
  enrollmentCourseId: ..., 
  score: ..., 
  dateRecorded: ..., 
};

// Call the `recordGradeRef()` function to get a reference to the mutation.
const ref = recordGradeRef(recordGradeVars);
// Variables can be defined inline as well.
const ref = recordGradeRef({ enrollmentStudentId: ..., enrollmentCourseId: ..., score: ..., dateRecorded: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = recordGradeRef(dataConnect, recordGradeVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.grade_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.grade_insert);
});
```

## UpdateStudentAddress
You can execute the `UpdateStudentAddress` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateStudentAddress(vars: UpdateStudentAddressVariables): MutationPromise<UpdateStudentAddressData, UpdateStudentAddressVariables>;

interface UpdateStudentAddressRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateStudentAddressVariables): MutationRef<UpdateStudentAddressData, UpdateStudentAddressVariables>;
}
export const updateStudentAddressRef: UpdateStudentAddressRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateStudentAddress(dc: DataConnect, vars: UpdateStudentAddressVariables): MutationPromise<UpdateStudentAddressData, UpdateStudentAddressVariables>;

interface UpdateStudentAddressRef {
  ...
  (dc: DataConnect, vars: UpdateStudentAddressVariables): MutationRef<UpdateStudentAddressData, UpdateStudentAddressVariables>;
}
export const updateStudentAddressRef: UpdateStudentAddressRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateStudentAddressRef:
```typescript
const name = updateStudentAddressRef.operationName;
console.log(name);
```

### Variables
The `UpdateStudentAddress` mutation requires an argument of type `UpdateStudentAddressVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateStudentAddressVariables {
  studentId: UUIDString;
  newAddress: string;
}
```
### Return Type
Recall that executing the `UpdateStudentAddress` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateStudentAddressData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateStudentAddressData {
  student_update?: Student_Key | null;
}
```
### Using `UpdateStudentAddress`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateStudentAddress, UpdateStudentAddressVariables } from '@dataconnect/generated';

// The `UpdateStudentAddress` mutation requires an argument of type `UpdateStudentAddressVariables`:
const updateStudentAddressVars: UpdateStudentAddressVariables = {
  studentId: ..., 
  newAddress: ..., 
};

// Call the `updateStudentAddress()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateStudentAddress(updateStudentAddressVars);
// Variables can be defined inline as well.
const { data } = await updateStudentAddress({ studentId: ..., newAddress: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateStudentAddress(dataConnect, updateStudentAddressVars);

console.log(data.student_update);

// Or, you can use the `Promise` API.
updateStudentAddress(updateStudentAddressVars).then((response) => {
  const data = response.data;
  console.log(data.student_update);
});
```

### Using `UpdateStudentAddress`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateStudentAddressRef, UpdateStudentAddressVariables } from '@dataconnect/generated';

// The `UpdateStudentAddress` mutation requires an argument of type `UpdateStudentAddressVariables`:
const updateStudentAddressVars: UpdateStudentAddressVariables = {
  studentId: ..., 
  newAddress: ..., 
};

// Call the `updateStudentAddressRef()` function to get a reference to the mutation.
const ref = updateStudentAddressRef(updateStudentAddressVars);
// Variables can be defined inline as well.
const ref = updateStudentAddressRef({ studentId: ..., newAddress: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateStudentAddressRef(dataConnect, updateStudentAddressVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.student_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.student_update);
});
```

