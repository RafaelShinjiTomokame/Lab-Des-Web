import React from 'react';
import {
  Paper,
  ToggleButtonGroup,
  ToggleButton,
  Button,
  Box,
  Typography,
} from '@mui/material';
import { DeleteSweep as DeleteSweepIcon } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { setFilter, clearCompleted } from '../store/habitsSlice';
import { CategoryFilter } from '../types/habit.types';

const categories: CategoryFilter[] = ['all', 'saúde', 'estudo', 'lazer', 'trabalho', 'outros'];

const FilterBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const { filter, items } = useAppSelector((state) => state.habits);
  
  const completedCount = items.filter(h => h.completed).length;

  const handleFilterChange = (
    event: React.MouseEvent<HTMLElement>,
    newFilter: CategoryFilter | null
  ) => {
    if (newFilter !== null) {
      dispatch(setFilter(newFilter));
    }
  };

  const handleClearCompleted = () => {
    dispatch(clearCompleted());
  };

  return (
    <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body1" color="textSecondary">
            Filtrar:
          </Typography>
          <ToggleButtonGroup
            value={filter}
            exclusive
            onChange={handleFilterChange}
            size="small"
          >
            {categories.map((cat) => (
              <ToggleButton key={cat} value={cat}>
                {cat === 'all' ? 'Todos' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>

        {completedCount > 0 && (
          <Button
            variant="outlined"
            color="error"
            startIcon={<DeleteSweepIcon />}
            onClick={handleClearCompleted}
            size="small"
          >
            Limpar Concluídos ({completedCount})
          </Button>
        )}
      </Box>
    </Paper>
  );
};

export default FilterBar;