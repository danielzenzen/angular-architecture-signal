import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

interface TodoState {
  todos: Todo[];
  isLoading: boolean;
}

const initialState: TodoState = {
  todos: [],
  isLoading: false,
};

export const TodoStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ todos }) => ({
    todosCount: computed(() => todos().length),
    completedCount: computed(() => todos().filter((t) => t.completed).length),
    pendingCount: computed(() => todos().filter((t) => !t.completed).length),
  })),
  withMethods((store) => ({
    addTodo(title: string) {
      const newTodo: Todo = {
        id: Date.now(),
        title,
        completed: false,
      };
      patchState(store, (state) => ({ todos: [...state.todos, newTodo] }));
    },
    toggleTodo(id: number) {
      patchState(store, (state) => ({
        todos: state.todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
      }));
    },
    removeTodo(id: number) {
      patchState(store, (state) => ({
        todos: state.todos.filter((todo) => todo.id !== id),
      }));
    },
    setLoading(isLoading: boolean) {
      patchState(store, { isLoading });
    },
  })),
);
