import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3001/",
  }),

  tagTypes: [
    "Job",
    "Resume",
    "Course",
    "Forum",
    "User",
    "AdminJob",
    "ForumMessage",
    "InfoCarousel",
    "ProjectCarousel",
    "LogoCarousel",
    "CourseVideo",
    "Comment"
    ],

  endpoints: (builder) => ({}),
});

export default apiSlice;
