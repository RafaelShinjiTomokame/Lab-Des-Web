import React, { useState } from 'react';
import {
  ListItem,
  ListItemText,
  Checkbox,
  IconButton,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Paper,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
} from '@mui/icons-material';
import { Habit } from '../types/habit.types';
import { useAppDispatch } from '../hooks/reduxHooks';
import { toggleHabit, deleteHabit, editHabit } from '../store/habitsSlice';

const categories = ['saúde', 'estudo', 'lazer', 'trabalho', 'outros'];

interface HabitItemProps {
  habit: Habit;
}

const HabitItem: React.FC<HabitItemProps> = ({ habit }) => {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(habit.name);
  const [editCategory, setEditCategory] = useState(habit.category);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editName.trim()) {
      dispatch(
        editHabit({
          id: habit.id,
          name: editName.trim(),
          category: editCategory,
        })
      );
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditName(habit.name);
    setEditCategory(habit.category);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <Paper elevation={2} sx={{ p: 2, mb: 1 }}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            size="small"
            sx={{ flex: 2, minWidth: '200px' }}
          />
          
          <FormControl size="small" sx={{ flex: 1, minWidth: '120px' }}>
            <InputLabel>Categoria</InputLabel>
            <Select
              value={editCategory}
              label="Categoria"
              onChange={(e) => setEditCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box>
            <IconButton onClick={handleSave} color="primary">
              <SaveIcon />
            </IconButton>
            <IconButton onClick={handleCancel} color="default">
              <CancelIcon />
            </IconButton>
          </Box>
        </Box>
      </Paper>
    );
  }

  return (
    <Paper
      elevation={1}
      sx={{
        mb: 1,
        bgcolor: habit.completed ? '#e8f5e8' : 'white',
        transition: 'background-color 0.3s',
      }}
    >
      <ListItem
        secondaryAction={
          <Box>
            <IconButton edge="end" onClick={handleEdit} sx={{ mr: 1 }}>
              <EditIcon />
            </IconButton>
            <IconButton edge="end" onClick={() => dispatch(deleteHabit(habit.id))}>
              <DeleteIcon />
            </IconButton>
          </Box>
        }
      >
        <Checkbox
          edge="start"
          checked={habit.completed}
          onChange={() => dispatch(toggleHabit(habit.id))}
          sx={{ mr: 1 }}
        />
        <ListItemText
          primary={habit.name}
          secondary={`Categoria: ${habit.category}`}
          sx={{
            textDecoration: habit.completed ? 'line-through' : 'none',
            color: habit.completed ? '#4caf50' : 'inherit',
          }}
        />
      </ListItem>
    </Paper>
  );
};

export default HabitItem;