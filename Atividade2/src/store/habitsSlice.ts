import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { HabitsState, Habit, CategoryFilter } from '../types/habit.types';

const initialState: HabitsState = {
  items: [],
  filter: 'all',
};

const habitsSlice = createSlice({
  name: 'habits',
  initialState,
  reducers: {
    addHabit: (state, action: PayloadAction<Omit<Habit, 'id' | 'completed'>>) => {
      const newHabit: Habit = {
        id: Date.now().toString(),
        name: action.payload.name,
        category: action.payload.category || 'outros',
        completed: false,
      };
      state.items.push(newHabit);
    },
    editHabit: (state, action: PayloadAction<{ id: string; name: string; category: string }>) => {
      const { id, name, category } = action.payload;
      const habit = state.items.find(h => h.id === id);
      if (habit) {
        habit.name = name;
        habit.category = category;
      }
    },
    toggleHabit: (state, action: PayloadAction<string>) => {
      const habit = state.items.find(h => h.id === action.payload);
      if (habit) {
        habit.completed = !habit.completed;
      }
    },
    deleteHabit: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(h => h.id !== action.payload);
    },
    clearCompleted: (state) => {
      state.items = state.items.filter(h => !h.completed);
    },
    setFilter: (state, action: PayloadAction<CategoryFilter>) => {
      state.filter = action.payload;
    },
  },
});

export const {
  addHabit,
  editHabit,
  toggleHabit,
  deleteHabit,
  clearCompleted,
  setFilter,
} = habitsSlice.actions;

export default habitsSlice.reducer;