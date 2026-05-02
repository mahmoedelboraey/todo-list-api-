import * as z from "zod";

export const createTodoSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, { message: "Title is required" })
        .max(255, { message: "Title must not exceed 255 characters" }),

    description: z
        .string()
        .trim()
        .max(1000, {
            message: "Description must not exceed 1000 characters",
        })
        .optional(),
});

export const updateTodoSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, { message: "Title cannot be empty" })
        .max(255, { message: "Title must not exceed 255 characters" })
        .optional(),

    description: z
        .string()
        .trim()
        .max(1000, {
            message: "Description must not exceed 1000 characters",
        })
        .optional(),

    completed: z.boolean().optional(),
});

export type CreateTodoDto = z.infer<typeof createTodoSchema>;
export type UpdateTodoDto = z.infer<typeof updateTodoSchema>;