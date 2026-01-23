import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
  type,
} from '@ngrx/signals';
import { addEntity, removeEntity, updateEntity, withEntities } from '@ngrx/signals/entities';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface UserState {
  isLoading: boolean;
  filter: string;
}

const initialState: UserState = {
  isLoading: false,
  filter: '',
};

export const UserStore = signalStore(
  { providedIn: 'root' },
  withEntities<User>(),
  withState(initialState),
  withComputed(({ entities, filter }) => ({
    filteredUsers: computed(() => {
      const filterValue = filter().toLowerCase();
      if (!filterValue) return entities();
      return entities().filter(
        (user) =>
          user.name.toLowerCase().includes(filterValue) || user.email.toLowerCase().includes(filterValue),
      );
    }),
    usersCount: computed(() => entities().length),
  })),
  withMethods((store) => ({
    addUser(user: User) {
      patchState(store, addEntity(user));
    },
    updateUser(id: number, changes: Partial<User>) {
      patchState(store, updateEntity({ id, changes }));
    },
    removeUser(id: number) {
      patchState(store, removeEntity(id));
    },
    setLoading(isLoading: boolean) {
      patchState(store, { isLoading });
    },
    setFilter(filter: string) {
      patchState(store, { filter });
    },
    loadUsers(users: User[]) {
      patchState(store, { isLoading: true });
      // Simulate async operation
      setTimeout(() => {
        patchState(store, { isLoading: false });
        users.forEach((user) => patchState(store, addEntity(user)));
      }, 1000);
    },
  })),
);
