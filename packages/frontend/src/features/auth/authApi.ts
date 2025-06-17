import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { SignUpFormValues, User, LogInValues } from './authTypes';

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3001/api" }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    register: builder.mutation<
      { success: boolean; message: string; data: User },
      SignUpFormValues
    >({
      query: (newUser) => ({
        url: "users",
        method: "POST",
        body: newUser,
      }),
    }),
    login: builder.mutation<
      { success: boolean; message: string; data: { user: User; token: string } },
      LogInValues
    >({
      query: (credentials) => ({
        url: "auth/login",
        method: "POST",
        body: credentials,
      }),
    }),
  }),
});

export const { useRegisterMutation, useLoginMutation } = authApi;