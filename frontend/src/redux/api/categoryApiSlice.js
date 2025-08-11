import { apiSlice } from './apiSlice';
import { CATEGORY_URL } from "../features/constants"
export const categoryApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
      getCategory: builder.query({
        query: () => ({
          url: `${CATEGORY_URL}/categories`, // Ensure the correct endpoint
        }),
      }),
      createCategory:builder.mutation({
        query:(data)=>({
         url:`${CATEGORY_URL}`,
         method:"POST",
         body:data
        })
       }), updateCategory: builder.mutation({
        query: ({ category_id, name }) => ({
            url: `${CATEGORY_URL}/${category_id}`,
            method: "PUT",
            body: { name },
        })
    }),
     deleteCategory:builder.mutation({
        query:(id)=>({
         url:`${CATEGORY_URL}/${id}`,
         method:"DELETE",
        })
       })
    }),
});
export const {useGetCategoryQuery,useCreateCategoryMutation,useDeleteCategoryMutation,useUpdateCategoryMutation}=categoryApiSlice;