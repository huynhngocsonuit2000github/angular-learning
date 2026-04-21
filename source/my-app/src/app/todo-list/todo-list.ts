import { Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Todo } from '../models/todo.model';
import { selectError, selectLoading, selectTodos } from '../shared/state/todo.reducer';
import { TodoActions } from '../shared/state/todo.actions';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-todo-list',
  styleUrl: './todo-list.scss',
  templateUrl: './todo-list.html',
})
export class TodoListComponent implements OnInit {
  private store = inject(Store);

  todos$: Observable<Todo[]> = this.store.select(selectTodos);
  loading$: Observable<boolean> = this.store.select(selectLoading);
  error$: Observable<string | null> = this.store.select(selectError);

  ngOnInit(): void {
    this.store.dispatch(TodoActions.loadTodos());
  }

  addTodo(title: string) {
    if (!title.trim()) return;

    this.store.dispatch(
      TodoActions.createTodo({
        todo: {
          title,
          isCompleted: false,
        },
      }),
    );
  }

  toggleTodo(todo: Todo) {
    this.store.dispatch(
      TodoActions.updateTodo({
        todo: {
          ...todo,
          isCompleted: !todo.isCompleted,
        },
      }),
    );
  }

  deleteTodo(id: number) {
    this.store.dispatch(TodoActions.deleteTodo({ id }));
  }
}
