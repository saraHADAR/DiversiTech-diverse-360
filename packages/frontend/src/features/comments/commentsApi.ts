import apiSlice from "../../app/apiSlice";
const commentApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getAllComments: builder.query<Comment[], void>({
            query: () => "/api/comments",
            providesTags: ["Comment"],
        }),
        getCommentsByCourseId: builder.query<Comment[], string>({
            query: (courseId) => `/api/comments/by-course/${courseId}`,
            providesTags: ["Comment"],
        }),
        createComment: builder.mutation({
            query: (formData: FormData) => ({
                url: '/api/comments',
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: ["Comment"],
        }),
        updateComment: builder.mutation<Comment, FormData>({
            query: (formData) => ({
                url: `/api/comments/${formData.get("id")}`,
                method: "PUT",
                body: formData,
            }),
            invalidatesTags: ["Comment"],
        }),

        deleteComment: builder.mutation<void, string>({
            query: (id) => ({
                url: `/api/comments/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Comment"],
        }),

    }),
});

export const {
    useGetAllCommentsQuery,
    useGetCommentsByCourseIdQuery,
    useCreateCommentMutation,
    useUpdateCommentMutation,
    useDeleteCommentMutation,
} = commentApiSlice;

export default commentApiSlice;
