import { BadRequestException, Injectable, NotFoundException,
} from "@nestjs/common";
import mongoose from "mongoose";
import { TodosRepository } from "./todos.repository";
import {
    CreateTodoDto,
    UpdateTodoDto,
} from "./todo.dbos";

@Injectable()
export class TodosService {
    constructor(
        private readonly todosRepository: TodosRepository
    ) {}

    private validateObjectId(id: string) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new BadRequestException("Invalid todo id");
        }
    }

    async getAll() {
        return this.todosRepository.findAll();
    }

    async getOne(id: string) {
        this.validateObjectId(id);
        const todo = await this.todosRepository.findById(id);
        if (!todo) {
            throw new NotFoundException(
                `Todo with id ${id} not found`
            );
        }

        return todo;
    }

    async create(dto: CreateTodoDto) {
        return this.todosRepository.create(dto);
    }

    async update(id: string, dto: UpdateTodoDto) {
        this.validateObjectId(id);

        const updatedTodo =
            await this.todosRepository.update(id, dto);

        if (!updatedTodo) {
            throw new NotFoundException(
                `Todo with id ${id} not found`
            );
        }

        return updatedTodo;
    }

    async replace(id: string, dto: CreateTodoDto) {
        this.validateObjectId(id);

        const replacedTodo =
            await this.todosRepository.replace(id, dto);

        if (!replacedTodo) {
            throw new NotFoundException(
                `Todo with id ${id} not found`
            );
        }

        return replacedTodo;
    }

    async complete(id: string) {
        this.validateObjectId(id);

        const todo = await this.todosRepository.findById(id);

        if (!todo) {
            throw new NotFoundException(
                `Todo with id ${id} not found`
            );
        }

        if (todo.completed) {
            return todo;
        }

        return this.todosRepository.update(id, {
            completed: true,
        });
    }

    async delete(id: string) {
        this.validateObjectId(id);

        const deletedTodo =
            await this.todosRepository.delete(id);

        if (!deletedTodo) {
            throw new NotFoundException(
                `Todo with id ${id} not found`
            );
        }
    }
}