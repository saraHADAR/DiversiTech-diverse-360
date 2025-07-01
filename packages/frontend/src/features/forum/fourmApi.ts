import apiSlice from "../../app/apiSlice";
import { Forum } from "./forumTypes";

interface ForumListResponse {
  data: Forum[];
  total: number;
}

const forumApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllForums: builder.query<ForumListResponse, { limit: number; offset: number }>({
      query: ({ limit, offset }) => `api/forums?limit=${limit}&offset=${offset}`,
      // חשוב כדי לא לדרוס נתונים כשה-offset משתנה
      serializeQueryArgs: ({ endpointName }) => endpointName,
      merge: (currentCache, newItems) => {
        currentCache.data.push(...newItems.data);
        currentCache.total = newItems.total;
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.offset !== previousArg?.offset;
      },
      providesTags: ["Forum"],
    }),

    getViewedForumIdsByUser: builder.query<string[], string>({
      query: (userId) => `api/forums/viewed?user_id=${userId}`,
    }),

    markForumViewed: builder.mutation<void, { forum_id: string; user_id: string }>({
      query: ({ forum_id, user_id }) => ({
        url: "/api/forums/mark-viewed",
        method: "POST",
        body: { forum_id, user_id },
      }),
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
        const { id, created_at, updated_at, ...forumToInsert } = newForum;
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
  useLazyGetAllForumsQuery, 
  useGetViewedForumIdsByUserQuery,
  useMarkForumViewedMutation,
  useGetForumByIdQuery,
  useGetForumByTitleQuery,
  useCreateForumMutation,
  useUpdateForumMutation,
  useDeleteForumMutation,
} = forumApiSlice;

export default forumApiSlice;
