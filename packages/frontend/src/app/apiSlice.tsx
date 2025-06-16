import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3001/",
  }),
  tagTypes: ["Job", "Course","Forum","User"],
  endpoints: (builder) => ({
    createUser: builder.mutation<any, any>({
      query: (newUser) => ({
        url: "users",
        method: "POST",
        body: newUser,
      }),
    }),
  }),
});
export const { useCreateUserMutation } = apiSlice;

export default apiSlice;
