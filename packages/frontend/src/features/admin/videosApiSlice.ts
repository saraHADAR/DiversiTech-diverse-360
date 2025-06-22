import apiSlice from "../../app/apiSlice";
import { CourseVideo } from "../../types/coursesTypes"; // הגדר טיפוס מתאים לוידאו
const videosApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getVideosByCourseId: builder.query<CourseVideo[], string>({
      query: (courseId) => `/api/videos/by-course/${courseId}`,
      providesTags: (result, error, courseId) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "CourseVideo" as const, id })),
              { type: "CourseVideo", id: `COURSE_${courseId}` },
            ]
          : [{ type: "CourseVideo", id: `COURSE_${courseId}` }],
    }),

    getVideoById: builder.query<CourseVideo, string>({
      query: (id) => `/api/videos/${id}`,
      providesTags: (result, error, id) => [{ type: "CourseVideo", id }],
    }),

    createVideo: builder.mutation<CourseVideo, FormData>({
      query: (formData) => ({
        url: "/api/videos",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: [{ type: "CourseVideo", id: "LIST" }],
    }),

    updateVideo: builder.mutation<CourseVideo, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/api/videos/${id}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "CourseVideo", id }],
    }),

    deleteVideo: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/videos/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [{ type: "CourseVideo", id }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetVideosByCourseIdQuery,
  useGetVideoByIdQuery,
  useCreateVideoMutation,
  useUpdateVideoMutation,
  useDeleteVideoMutation,
} = videosApiSlice;

export default videosApiSlice;
