import apiSlice from "../../app/apiSlice";
import { Forum } from "./forumTypes"; // שים לב: צריך גם לשנות את שם הקובץ בעתיד

const forumApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    getAllForums: builder.query<Forum[], void>({
      query: () => "api/forums",
      providesTags: ["Forum"],
    }),

    getForumById: builder.query<Forum, string>({
      query: (id) => `api/forums/${id}`,
      providesTags: ["Forum"],
    }),

    getForumByTitle: builder.query<Forum, string>({
      query: (title) => `api/forums/title/${title}`,
      providesTags: ["Forum"],
    }),

  createForum: builder.mutation<Forum, Forum>({
  query: (newForum) => {
    const {id,created_at,updated_at,...forumToInsert
    } = newForum;

    return {
      url: "api/forums",
      method: "POST",
      body: forumToInsert
    };
  },
  invalidatesTags: ["Forum"],
}),

    updateForum: builder.mutation<Forum, Forum>({
      query: (updatedForum) => ({
      url: `api/forums/${updatedForum.id}/permissions`,
        method: "PUT",
        body: updatedForum,
      }),
      invalidatesTags: ["Forum"],
    }),

    deleteForum: builder.mutation<void, string>({
      query: (id) => ({
        url: `api/forums/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Forum"],
    }),
  }),
});

export const {
  useGetAllForumsQuery,
  useGetForumByIdQuery,
  useGetForumByTitleQuery,
  useCreateForumMutation,
  useUpdateForumMutation,
  useDeleteForumMutation,
} = forumApiSlice;

export default forumApiSlice;
