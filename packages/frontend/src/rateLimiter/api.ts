import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
  }),
  endpoints: (builder) => ({
    getExample: builder.query<{ data: string }, void>({
      query: () => '/example',
    }),
  }),
  tagTypes: [],
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  keepUnusedDataFor: 30,
});
export const { useGetExampleQuery } = api;