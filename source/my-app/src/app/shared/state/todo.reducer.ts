import { createFeature, createReducer, on } from '@ngrx/store';
import { TodoActions } from './todo.actions';
import { Todo } from '../../models/todo.model';

export interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}

const initialState: TodoState = {
  todos: [],
  loading: false,
  error: null,
};

const reducer = createReducer(
  initialState,

  on(TodoActions.loadTodos, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(TodoActions.loadTodosSuccess, (state, { todos }) => ({
    ...state,
    todos,
    loading: false,
  })),

  on(TodoActions.loadTodosFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(TodoActions.createTodo, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(TodoActions.createTodoSuccess, (state, { todo }) => ({
    ...state,
    todos: [...state.todos, todo],
    loading: false,
  })),

  on(TodoActions.createTodoFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(TodoActions.updateTodo, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(TodoActions.updateTodoSuccess, (state, { todo }) => ({
    ...state,
    todos: state.todos.map((x) => (x.id === todo.id ? todo : x)),
    loading: false,
  })),

  on(TodoActions.updateTodoFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(TodoActions.deleteTodo, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(TodoActions.deleteTodoSuccess, (state, { id }) => ({
    ...state,
    todos: state.todos.filter((x) => x.id !== id),
    loading: false,
  })),

  on(TodoActions.deleteTodoFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
);

export const todoFeature = createFeature({
  name: 'todos',
  reducer,
});

export const {
  name: todoFeatureKey,
  reducer: todoReducer,
  selectTodosState,
  selectTodos,
  selectLoading,
  selectError,
} = todoFeature;
