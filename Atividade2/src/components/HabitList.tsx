import React from 'react';
import { List, Typography, Paper } from '@mui/material'; // Box removido
import { useAppSelector } from '../hooks/reduxHooks';
import HabitItem from './HabitItem';

const HabitList: React.FC = () => {
  const { items, filter } = useAppSelector((state) => state.habits);

  const filteredHabits = items.filter((habit) => {
    if (filter === 'all') return true;
    return habit.category === filter;
  });

  if (filteredHabits.length === 0) {
    return (
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="textSecondary">
          Nenhum hábito encontrado
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {items.length === 0
            ? 'Adicione seu primeiro hábito!'
            : 'Nenhum hábito nesta categoria'}
        </Typography>
      </Paper>
    );
  }

  return (
    <List sx={{ width: '100%' }}>
      {filteredHabits.map((habit) => (
        <HabitItem key={habit.id} habit={habit} />
      ))}
    </List>
  );
};

export default HabitList;