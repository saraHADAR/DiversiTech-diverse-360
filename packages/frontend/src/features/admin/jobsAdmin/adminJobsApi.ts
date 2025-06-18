import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Job } from '../../../../src/types/jobsTypes';

export const adminJobsApi = createApi({
    reducerPath: 'adminJobsApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001' }),
    tagTypes: ['AdminJob'],
    endpoints: (builder) => ({
        getJobs: builder.query<Job[], void>({
            query: () => '/jobs',
            providesTags: ['AdminJob'],
        }),

        deleteJob: builder.mutation<{ success: boolean }, string>({
            query: (id) => ({
                url: `/jobs/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['AdminJob'],
        }),

        updateJob: builder.mutation<Job, { id: string; updatedData: Partial<Job> }>({
            query: ({ id, updatedData }) => ({
                url: `/jobs/${id}`,
                method: 'PATCH',
                body: updatedData,
            }),
            invalidatesTags: ['AdminJob'],
        }),
    }),
});

export const {
    useGetJobsQuery,
    useDeleteJobMutation,
    useUpdateJobMutation, // ← אל תשכחי לייצא!
} = adminJobsApi;
