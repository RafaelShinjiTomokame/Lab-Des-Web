export interface Habit {
  id: string;
  name: string;
  category: string;
  completed: boolean;
}

export type CategoryFilter = 'all' | 'saúde' | 'estudo' | 'lazer' | 'trabalho' | 'outros';

export interface HabitsState {
  items: Habit[];
  filter: CategoryFilter;
}