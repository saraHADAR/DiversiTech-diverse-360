import apiSlice from "../../app/apiSlice";
import { Forum } from "./forumTypes"; // שים לב: צריך גם לשנות את שם הקובץ בעתיד

const forumApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllForums: builder.query<Forum[], void>({
      query: () => "/getAllForumsSortedByActivity",
      providesTags: ["Forum"],
    }),

    getForumById: builder.query<Forum, string>({
      query: (id) => `/forums/${id}`,
      providesTags: ["Forum"],
    }),

    createForum: builder.mutation<Forum, Forum>({
      query: (newForum) => ({
        url: "/addForum",
        method: "POST",
        body: newForum,
      }),
      invalidatesTags: ["Forum"],
    }),

    updateForum: builder.mutation<Forum, Forum>({
      query: (updatedForum) => ({
        url: `/forums/${updatedForum.id}`,
        method: "PUT",
        body: updatedForum,
      }),
      invalidatesTags: ["Forum"],
    }),

    deleteForum: builder.mutation<void, string>({
      query: (id) => ({
        url: `/deleteForum/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Forum"],
    }),
  }),
});

export const {
  useGetAllForumsQuery,
  useGetForumByIdQuery,
  useCreateForumMutation,
  useUpdateForumMutation,
  useDeleteForumMutation,
} = forumApiSlice;

export default forumApiSlice;
