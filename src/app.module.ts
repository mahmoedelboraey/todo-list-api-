

import {
    MiddlewareConsumer, Module,
    NestModule, RequestMethod,
} from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { TodosModule } from "./todos/todos.module";
import { LoggerMiddleware } from "./middleware/logger.middleware";

@Module({
    imports: [
        MongooseModule.forRoot("mongodb://localhost:27017/todo-taha"),
        TodosModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer
            .apply(LoggerMiddleware)
            .forRoutes({ path: "todos", method: RequestMethod.ALL }); // كان "todo" غلط
    }
}