import apiSlice from "../../app/apiSlice";
import { ForumMessage } from "./forumMessageTypes";

const forumMessageApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    getAllForumMessagesByForumId: builder.query<ForumMessage[], string>({
      query: (forum_id) => `/api/messages/${forum_id}`,
      providesTags: ["ForumMessage"],
    }),

    getForumMessageById: builder.query<ForumMessage, string>({
      query: (id) => `/api/messages/message/${id}`,
      providesTags: ["ForumMessage"],
    }),

    addForumMessage: builder.mutation<ForumMessage, Omit<ForumMessage, 'id' | 'sent_at' | 'updated_at'>>({
      query: (newMessage) => ({
        url: "/api/messages",
        method: "POST",
        body: newMessage,
      }),
      // invalidatesTags: ["ForumMessage"],
        invalidatesTags: ["ForumMessage", "Forum"], // הוסיפי גם Forum!

    }),

    updateForumMessage: builder.mutation<ForumMessage, Partial<Omit<ForumMessage, 'id'>> & { id: string }>({
      query: ({ id, ...patch }) => ({
        url: `/api/messages/update/${id}`,
        method: "PUT",
        body: patch,
      }),
      invalidatesTags: ["ForumMessage"],
    }),

    deleteForumMessage: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/messages/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["ForumMessage"],
    }),

  }),
});

export const {
  useGetAllForumMessagesByForumIdQuery,
  useGetForumMessageByIdQuery,
  useAddForumMessageMutation,
  useUpdateForumMessageMutation,
  useDeleteForumMessageMutation,
} = forumMessageApiSlice;

export default forumMessageApiSlice;
