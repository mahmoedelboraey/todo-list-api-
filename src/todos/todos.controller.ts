import {Body,Controller,Delete,Get,HttpCode,HttpStatus,Param,Patch,Post,Put,} from "@nestjs/common";
import { TodosService } from "./todos.service";
import { ZodPipe } from "src/Pipes/zodpipe";
import {createTodoSchema,updateTodoSchema,} from "./todo.dbos";
import type {CreateTodoDto , UpdateTodoDto} from "./todo.dbos"
@Controller("todos")
export class TodosController {
    constructor(
        private readonly todosService: TodosService
    ) {}

    @Get()
    getAll() {
        return this.todosService.getAll();
    }

    @Get(":id")
    getOne(@Param("id") id: string) {
        return this.todosService.getOne(id);
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(
        @Body(new ZodPipe(createTodoSchema))
        dto: CreateTodoDto
    ) {
        return this.todosService.create(dto);
    }
    @Put(":id")
    replace(
        @Param("id") id: string,
        @Body(new ZodPipe(createTodoSchema))
        dto: CreateTodoDto
    ) {
        return this.todosService.replace(id, dto);
    }
    @Patch(":id")
    update(
        @Param("id") id: string,

        @Body(new ZodPipe(updateTodoSchema))
        dto: UpdateTodoDto
    ) {
        return this.todosService.update(id, dto);
    }
    @Patch(":id/complete")
    complete(@Param("id") id: string) {
        return this.todosService.complete(id);
    }   @Delete(":id")
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param("id") id: string) {
        return this.todosService.delete(id);
    }
}