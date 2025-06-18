import apiSlice from "../../app/apiSlice";
import { Course, NewCourse } from "./coursesTypes";
const courseApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getAllCourses: builder.query<Course[], void>({
            query: () => "/api/courses",
            providesTags: ["Course"],
        }),
        getCourseByTitle: builder.query<Course, string>({
            query: (title) => `/api/courses/${title}`,
            providesTags: ["Course"],
        }),
        getCoursesBySubject: builder.query<Course[], string>({
            query: (subject) => `/api/courses/subject/${subject}`,
            providesTags: ["Course"]
        }),
        getCoursesByLecturer: builder.query<Course[], string>({
            query: (lecturer) => `/api/courses/lecturer/${lecturer}`,
            providesTags: ["Course"]
        }),
        createCourse: builder.mutation<Course, NewCourse>({
            query: (newCourse) => ({
                url: "/api/courses",
                method: "POST",
                body: newCourse,
            }),
            invalidatesTags: ["Course"],
        }),
        updateCourse: builder.mutation<Course, Course>({
            query: (updateCourse) => ({
                url: `/api/courses/${updateCourse.id}`,
                method: "PUT",
                body: updateCourse,
            }),
            invalidatesTags: ["Course"],
        }),

        deleteCourse: builder.mutation<void, string>({
            query: (id) => ({
                url: `/api/courses/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Course"],
        }),

    }),
});

export const {
    useGetAllCoursesQuery,
    useGetCourseByTitleQuery,
    useGetCoursesByLecturerQuery,
    useGetCoursesBySubjectQuery,
    useCreateCourseMutation,
    useUpdateCourseMutation,
    useDeleteCourseMutation,
} = courseApiSlice;

export default courseApiSlice;
