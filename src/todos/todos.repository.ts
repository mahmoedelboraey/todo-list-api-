import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { ITodo, TODO_MODEL } from "./todo.schema";
import {
    CreateTodoDto,
    UpdateTodoDto,
} from "./todo.dbos";

@Injectable()
export class TodosRepository {
    constructor(
        @InjectModel(TODO_MODEL)
        private readonly todoModel: Model<ITodo>
    ) {}

    async findAll() {
        return this.todoModel.find().lean().exec();
    }

    async findById(id: string) {
        return this.todoModel.findById(id).lean().exec();
    }

    async create(dto: CreateTodoDto) {
        const todo = new this.todoModel(dto);
        return todo.save();
    }

    async update(id: string, dto: UpdateTodoDto) {
        return this.todoModel
            .findByIdAndUpdate(id, dto, {
                new: true,
            })
            .lean()
            .exec();
    }

    async replace(id: string, dto: CreateTodoDto) {
        return this.todoModel
            .findOneAndReplace(
                { _id: id },
                {
                    ...dto,
                    completed: false,
                },
                {
                    new: true,
                }
            )
            .lean()
            .exec();
    }

    async delete(id: string) {
        return this.todoModel.findByIdAndDelete(id).exec();
    }
}