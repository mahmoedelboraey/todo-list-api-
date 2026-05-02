import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import {TODO_MODEL,todoSchema} from "./todo.schema";
import { TodosController } from "./todos.controller";
import { TodosService } from "./todos.service";
import { TodosRepository } from "./todos.repository";

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: TODO_MODEL,
                schema: todoSchema,
            },
        ]),
    ],

    controllers: [TodosController],
    providers: [
        TodosService,
        TodosRepository,
    ],
})
export class TodosModule {}
