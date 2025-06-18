import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3001/",
  }),
<<<<<<< HEAD
  tagTypes: ["Job", "Course", "Forum", "User", ],
=======
  tagTypes: ["Job", "Course","Forum","User","ForumMessage"],
>>>>>>> origin/main
  endpoints: (builder) => ({}),
});

export default apiSlice;
