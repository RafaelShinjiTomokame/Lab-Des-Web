import { Container, Typography } from '@mui/material';
import HabitForm from './components/HabitForm';
import HabitList from './components/HabitList';
import FilterBar from './components/FilterBar';

function App() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ mb: 4 }}>
        📋 Controle de Hábitos Diários
      </Typography>

      <HabitForm />
      <FilterBar />
      <HabitList />
    </Container>
  );
}

export default App;