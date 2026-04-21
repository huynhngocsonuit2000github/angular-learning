import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { TodoActions } from './todo.actions';
import { catchError, map, mergeMap, of } from 'rxjs';
import { TodoService } from '../../services/todo-service';

@Injectable()
export class TodoEffects {
  private actions$ = inject(Actions);
  private todoService = inject(TodoService);

  loadTodos$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.loadTodos),
      mergeMap(() =>
        this.todoService.getTodos().pipe(
          map((todos) => TodoActions.loadTodosSuccess({ todos })),
          catchError((err) =>
            of(TodoActions.loadTodosFailure({ error: err.message || 'Load todos failed' })),
          ),
        ),
      ),
    ),
  );

  createTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.createTodo),
      mergeMap(({ todo }) =>
        this.todoService.createTodo(todo).pipe(
          map((created) => TodoActions.createTodoSuccess({ todo: created })),
          catchError((err) =>
            of(TodoActions.createTodoFailure({ error: err.message || 'Create todo failed' })),
          ),
        ),
      ),
    ),
  );

  updateTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.updateTodo),
      mergeMap(({ todo }) =>
        this.todoService.updateTodo(todo).pipe(
          map(() => TodoActions.updateTodoSuccess({ todo })),
          catchError((err) =>
            of(TodoActions.updateTodoFailure({ error: err.message || 'Update todo failed' })),
          ),
        ),
      ),
    ),
  );

  deleteTodo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodoActions.deleteTodo),
      mergeMap(({ id }) =>
        this.todoService.deleteTodo(id).pipe(
          map(() => TodoActions.deleteTodoSuccess({ id })),
          catchError((err) =>
            of(TodoActions.deleteTodoFailure({ error: err.message || 'Delete todo failed' })),
          ),
        ),
      ),
    ),
  );
}
