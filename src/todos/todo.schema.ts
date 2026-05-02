import { Document, Schema } from "mongoose";

export interface ITodo extends Document {
    title: string;
    description?: string;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export const todoSchema = new Schema<ITodo>(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 255,
        },

        description: {
            type: String,
            trim: true,
            maxlength: 1000,
        },

        completed: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

export const TODO_MODEL = "Todo";