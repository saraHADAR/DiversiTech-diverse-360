
import apiSlice from "../../app/apiSlice";
import { Job } from "../../types/jobsTypes";

const jobApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllJobs: builder.query<Job[], number | void>({        
      query: (page = 0) => `/jobs?page=${page}`,            
      providesTags: (result) =>                             
        result
          ? [
              ...result.map(({ id }) => ({ type: "Job" as const, id })),
              { type: "Job", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Job", id: "PARTIAL-LIST" }],
    }),


    getJobById: builder.query<Job, string>({
      query: (id) => `/jobs/${id}`,
      providesTags: ["Job"],
    }),

    createJob: builder.mutation<
      Job,
      Pick<Job, "title" | "description" | "location" | "requirements">
    >({
      query: (newJob) => ({
        url: "/jobs",
        method: "POST",
        body: newJob,
      }),
      invalidatesTags: ["Job"],
    }),

    updateJob: builder.mutation<Job, Job>({
      query: (updateJob) => ({
        url: `/jobs/${updateJob.id}`,
        method: "PUT",
        body: updateJob,
      }),
      invalidatesTags: ["Job"],
    }),

    deleteJob: builder.mutation<void, string>({
      query: (id) => ({
        url: `/jobs/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Job"],
    }),
  }),
});

export const {
  useGetAllJobsQuery,   
  useGetJobByIdQuery,
  useCreateJobMutation,
  useUpdateJobMutation,
  useDeleteJobMutation,
} = jobApiSlice;

export default jobApiSlice;
