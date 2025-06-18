import apiSlice from "../../app/apiSlice"
import { User } from "../users/usersTypes"

const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // שליפת כל המשתמשים עם המרה ל־camelCase
    getAllUsers: builder.query<User[], void>({
      query: () => "/api/users",
      transformResponse: (response: { success: boolean; data: any[] }) => {
        return response.data.map((u) => ({
          id: u.id,
          firstName: u.first_name,
          lastName: u.last_name,
          email: u.email,
          password: u.password,
          phone: u.phone,
          role: u.role,
          group: u.group,
          createdAt: new Date(u.created_at),
        }));
      },
      providesTags: ["User"],
    }),

    // שליפת משתמש לפי ID
    getUserById: builder.query<User, string>({
      query: (id) => `/api/users/${id}`,
      providesTags: (result, error, id) => [{ type: "User", id }],
    }),

    // יצירת משתמש חדש
    createUser: builder.mutation<User, Partial<User>>({
      query: (newUser) => ({
        url: "/api/users",
        method: "POST",
        body: newUser,
      }),
      invalidatesTags: ["User"],
    }),

    // עדכון משתמש קיים
    updateUser: builder.mutation<User, User>({
      query: (updatedUser) => ({
        url: `/api/users/${updatedUser.id}`,
        method: "PUT",
        body: updatedUser,
      }),
      invalidatesTags: (result, error, user) => [{ type: "User", id: user.id }],
    }),

    // מחיקת משתמש לפי ID
    deleteUser: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
  }),
})

export const {
  useGetAllUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = userApiSlice

export default userApiSlice
