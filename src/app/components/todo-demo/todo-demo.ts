import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoStore } from '../../store/todo.store';

@Component({
  selector: 'app-todo-demo',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-demo.html',
  styleUrl: './todo-demo.css',
})
export class TodoDemo {
  todoStore = inject(TodoStore);
  newTodoTitle = signal('');

  addTodo() {
    const title = this.newTodoTitle().trim();
    if (title) {
      this.todoStore.addTodo(title);
      this.newTodoTitle.set('');
    }
  }

  toggleTodo(id: number) {
    this.todoStore.toggleTodo(id);
  }

  removeTodo(id: number) {
    this.todoStore.removeTodo(id);
  }
}
