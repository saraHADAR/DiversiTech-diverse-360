import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Job } from '../../../../src/types/jobsTypes';

export const adminJobsApi = createApi({
    reducerPath: 'adminJobsApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001' }), // שימי לב לכתובת
    tagTypes: ['AdminJob'],
    endpoints: (builder) => ({
        // קריאה לקבלת רשימת משרות
        getJobs: builder.query<Job[], void>({
            query: () => '/jobs',
            providesTags: ['AdminJob'],
        }),

        // מחיקת משרה
        deleteJob: builder.mutation<{ success: boolean }, string>({
            query: (id) => ({
                url: `/jobs/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['AdminJob'],
        }),
    }),
});

export const {
    useGetJobsQuery,
    useDeleteJobMutation
} = adminJobsApi;
