import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { AuthState } from "./authSlice";
import { AuthResponse, BlogPost, Profile, Section, Skill } from "../types/content";
import type { RootState } from "./store";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers, { getState }) => {
      const state = getState() as RootState;
      if (state.auth.token) {
        headers.set("authorization", `Bearer ${state.auth.token}`);
      }
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Profile", "Skill", "Section", "Blog"],
  endpoints: (builder) => ({
    loginWithGoogle: builder.mutation<AuthResponse, { idToken: string }>({
      query: (body) => ({ url: "/auth/google", method: "POST", body }),
    }),
    loginWithFirebase: builder.mutation<AuthResponse, { idToken: string }>({
      query: (body) => ({ url: "/auth/firebase", method: "POST", body }),
    }),
    getProfile: builder.query<Profile, void>({
      query: () => "/profile",
      providesTags: ["Profile"],
    }),
    updateProfile: builder.mutation<Profile, Partial<Profile>>({
      query: (body) => ({ url: "/profile", method: "PUT", body }),
      invalidatesTags: ["Profile"],
    }),
    getSkills: builder.query<Skill[], void>({
      query: () => "/skills",
      providesTags: ["Skill"],
    }),
    createSkill: builder.mutation<Skill, Partial<Skill>>({
      query: (body) => ({ url: "/skills", method: "POST", body }),
      invalidatesTags: ["Skill"],
    }),
    updateSkill: builder.mutation<Skill, { id: string; data: Partial<Skill> }>({
      query: ({ id, data }) => ({ url: `/skills/${id}`, method: "PUT", body: data }),
      invalidatesTags: ["Skill"],
    }),
    deleteSkill: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/skills/${id}`, method: "DELETE" }),
      invalidatesTags: ["Skill"],
    }),
    getSections: builder.query<Section[], void>({
      query: () => "/sections",
      providesTags: ["Section"],
    }),
    createSection: builder.mutation<Section, Partial<Section>>({
      query: (body) => ({ url: "/sections", method: "POST", body }),
      invalidatesTags: ["Section"],
    }),
    updateSection: builder.mutation<Section, { id: string; data: Partial<Section> }>({
      query: ({ id, data }) => ({ url: `/sections/${id}`, method: "PUT", body: data }),
      invalidatesTags: ["Section"],
    }),
    deleteSection: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/sections/${id}`, method: "DELETE" }),
      invalidatesTags: ["Section"],
    }),
    getBlogPosts: builder.query<BlogPost[], void>({
      query: () => "/blog",
      providesTags: ["Blog"],
    }),
    getBlogPost: builder.query<BlogPost, string>({
      query: (slug) => `/blog/${slug}`,
      providesTags: ["Blog"],
    }),
    createBlogPost: builder.mutation<BlogPost, Partial<BlogPost>>({
      query: (body) => ({ url: "/blog", method: "POST", body }),
      invalidatesTags: ["Blog"],
    }),
    updateBlogPost: builder.mutation<BlogPost, { id: string; data: Partial<BlogPost> }>({
      query: ({ id, data }) => ({ url: `/blog/${id}`, method: "PUT", body: data }),
      invalidatesTags: ["Blog"],
    }),
    deleteBlogPost: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/blog/${id}`, method: "DELETE" }),
      invalidatesTags: ["Blog"],
    }),
  }),
});

export const {
  useLoginWithGoogleMutation,
  useLoginWithFirebaseMutation,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetSkillsQuery,
  useCreateSkillMutation,
  useUpdateSkillMutation,
  useDeleteSkillMutation,
  useGetSectionsQuery,
  useCreateSectionMutation,
  useUpdateSectionMutation,
  useDeleteSectionMutation,
  useGetBlogPostsQuery,
  useGetBlogPostQuery,
  useCreateBlogPostMutation,
  useUpdateBlogPostMutation,
  useDeleteBlogPostMutation,
} = api;

export type ApiAuthState = AuthState;
