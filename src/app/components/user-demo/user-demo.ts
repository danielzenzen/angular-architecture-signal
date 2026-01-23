import { CommonModule } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type User, UserStore } from '../../store/user.store';

@Component({
  selector: 'app-user-demo',
  imports: [CommonModule, FormsModule],
  templateUrl: './user-demo.html',
  styleUrl: './user-demo.css',
})
export class UserDemo {
  userStore = inject(UserStore);
  searchQuery = signal('');

  constructor() {
    // Load some demo users
    this.loadDemoUsers();

    // Update filter when search query changes
    effect(() => {
      this.userStore.setFilter(this.searchQuery());
    });
  }

  private loadDemoUsers() {
    const demoUsers: User[] = [
      { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
      { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Manager' },
    ];

    this.userStore.loadUsers(demoUsers);
  }

  removeUser(id: number) {
    this.userStore.removeUser(id);
  }
}
