import React, { useState } from 'react';
import {
  Paper,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
} from '@mui/material';
import { useAppDispatch } from '../hooks/reduxHooks';
import { addHabit } from '../store/habitsSlice';

const categories = ['saúde', 'estudo', 'lazer', 'trabalho', 'outros'];

const HabitForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('outros');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      dispatch(addHabit({ name: name.trim(), category }));
      setName('');
      setCategory('outros');
    }
  };

  const handleCategoryChange = (e: any) => {
    setCategory(e.target.value);
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <form onSubmit={handleSubmit}>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            label="Nome do Hábito"
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            sx={{ flex: 2, minWidth: '200px' }}
          />
          
          <FormControl sx={{ flex: 1, minWidth: '120px' }}>
            <InputLabel>Categoria</InputLabel>
            <Select
              value={category}
              label="Categoria"
              onChange={handleCategoryChange}
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ flex: 0.5 }}
          >
            Adicionar
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default HabitForm;