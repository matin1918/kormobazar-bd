# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useInsertUserData, useUpdateUser, useDeleteUser, useGetCurrentUser, useListAllUsers, useCreateJob, useUpdateJob, useDeleteJob, useGetJob, useListJobs } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useInsertUserData(insertUserDataVars);

const { data, isPending, isSuccess, isError, error } = useUpdateUser(updateUserVars);

const { data, isPending, isSuccess, isError, error } = useDeleteUser();

const { data, isPending, isSuccess, isError, error } = useGetCurrentUser();

const { data, isPending, isSuccess, isError, error } = useListAllUsers();

const { data, isPending, isSuccess, isError, error } = useCreateJob(createJobVars);

const { data, isPending, isSuccess, isError, error } = useUpdateJob(updateJobVars);

const { data, isPending, isSuccess, isError, error } = useDeleteJob(deleteJobVars);

const { data, isPending, isSuccess, isError, error } = useGetJob(getJobVars);

const { data, isPending, isSuccess, isError, error } = useListJobs();

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { insertUserData, updateUser, deleteUser, getCurrentUser, listAllUsers, createJob, updateJob, deleteJob, getJob, listJobs } from '@dataconnect/generated';


// Operation InsertUserData:  For variables, look at type InsertUserDataVars in ../index.d.ts
const { data } = await InsertUserData(dataConnect, insertUserDataVars);

// Operation UpdateUser:  For variables, look at type UpdateUserVars in ../index.d.ts
const { data } = await UpdateUser(dataConnect, updateUserVars);

// Operation DeleteUser: 
const { data } = await DeleteUser(dataConnect);

// Operation GetCurrentUser: 
const { data } = await GetCurrentUser(dataConnect);

// Operation ListAllUsers: 
const { data } = await ListAllUsers(dataConnect);

// Operation CreateJob:  For variables, look at type CreateJobVars in ../index.d.ts
const { data } = await CreateJob(dataConnect, createJobVars);

// Operation UpdateJob:  For variables, look at type UpdateJobVars in ../index.d.ts
const { data } = await UpdateJob(dataConnect, updateJobVars);

// Operation DeleteJob:  For variables, look at type DeleteJobVars in ../index.d.ts
const { data } = await DeleteJob(dataConnect, deleteJobVars);

// Operation GetJob:  For variables, look at type GetJobVars in ../index.d.ts
const { data } = await GetJob(dataConnect, getJobVars);

// Operation ListJobs: 
const { data } = await ListJobs(dataConnect);


```