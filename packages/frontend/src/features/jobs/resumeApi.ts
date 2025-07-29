import apiSlice from "../../app/apiSlice";
import { Resume } from '../../../../backend/src/models/ResumeModel'; // ייבוא ה-interface החדש של Resume

const resumeApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    uploadResume: builder.mutation<void, FormData>({
      query: (formData) => ({
        url: "/api/resumes/upload",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Resume"],
    }),

    // --- Endpoint חדש לשליפת קורות חיים לפי מזהה משרה ---
    getResumesByJobId: builder.query<Resume[], string>({
      query: (jobId) => `/api/resumes/job/${jobId}`, // הנתיב החדש שהגדרנו ב-backend
      providesTags: (result, error, jobId) =>
        result
          ? [
            ...result.map(({ id }) => ({ type: 'Resume' as const, id })),
            { type: 'Resume', id: 'LIST' },
          ]
          : [{ type: 'Resume', id: 'LIST' }],
    }),

    analyzeResume: builder.mutation<{ analysis: string }, FormData>({
      query: (formData) => ({
        url: "/api/analyze-resume",
        method: "POST",
        body: formData,
      }),
    }),

    generateCoverLetter: builder.mutation<{ content:string }, FormData>({
      query: (formData) => ({
        url: '/api/coverLetter',
        method: 'POST',
        body: formData,
      }),
    })
  }),

});

export const {
  useUploadResumeMutation,
  useGetResumesByJobIdQuery, // <-- ייצוא ה-hook החדש
  useAnalyzeResumeMutation,
  useGenerateCoverLetterMutation,
} = resumeApi;

export default resumeApi;