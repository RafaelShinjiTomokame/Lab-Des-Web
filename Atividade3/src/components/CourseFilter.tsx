import React, { useState, useMemo } from 'react';
import { useBooks } from '../context/BooksContext';
import {
  Card,
  CardContent,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Paper,
  Chip,
  SelectChangeEvent
} from '@mui/material';

export default function CourseFilter() {
  const { books } = useBooks();
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [selectedSemester, setSelectedSemester] = useState<number | ''>('');

  // Obter lista única de disciplinas
  const courses = useMemo(() => {
    const uniqueCourses = [...new Set(books.map(book => book.course))];
    return uniqueCourses.sort();
  }, [books]);

  // Obter lista única de semestres
  const semesters = useMemo(() => {
    const uniqueSemesters = [...new Set(books.map(book => book.semester))];
    return uniqueSemesters.sort((a, b) => a - b);
  }, [books]);

  // Filtrar livros com base nos critérios selecionados
  const filteredBooks = useMemo(() => {
    let filtered = [...books];

    if (selectedCourse) {
      filtered = filtered.filter(book => book.course === selectedCourse);
    }

    if (selectedSemester !== '') {
      filtered = filtered.filter(book => book.semester === selectedSemester);
    }

    return filtered;
  }, [books, selectedCourse, selectedSemester]);

  const handleCourseChange = (event: SelectChangeEvent) => {
    setSelectedCourse(event.target.value);
  };

  const handleSemesterChange = (event: SelectChangeEvent<number>) => {
    setSelectedSemester(event.target.value as number | '');
  };

  const handleClearFilters = () => {
    setSelectedCourse('');
    setSelectedSemester('');
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Filtrar Referências Bibliográficas
      </Typography>

      {/* Filtros */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <FormControl sx={{ minWidth: 250 }}>
            <InputLabel>Disciplina</InputLabel>
            <Select
              value={selectedCourse}
              label="Disciplina"
              onChange={handleCourseChange}
            >
              <MenuItem value="">Todas as disciplinas</MenuItem>
              {courses.map((course) => (
                <MenuItem key={course} value={course}>
                  {course}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel>Semestre</InputLabel>
            <Select
              value={selectedSemester}
              label="Semestre"
              onChange={handleSemesterChange}
            >
              <MenuItem value="">Todos os semestres</MenuItem>
              {semesters.map((semester) => (
                <MenuItem key={semester} value={semester}>
                  {semester}º Semestre
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Chip
            label="Limpar Filtros"
            onClick={handleClearFilters}
            variant="outlined"
            sx={{ height: 56, cursor: 'pointer' }}
          />
        </Box>

        {/* Chips dos filtros aplicados */}
        {(selectedCourse || selectedSemester) && (
          <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Filtros aplicados:
            </Typography>
            {selectedCourse && (
              <Chip
                label={`Disciplina: ${selectedCourse}`}
                size="small"
                onDelete={() => setSelectedCourse('')}
              />
            )}
            {selectedSemester && (
              <Chip
                label={`${selectedSemester}º Semestre`}
                size="small"
                onDelete={() => setSelectedSemester('')}
              />
            )}
          </Box>
        )}
      </Paper>

      {/* Contador de resultados */}
      <Typography variant="h6" gutterBottom>
        Resultados encontrados: {filteredBooks.length} livro(s)
      </Typography>

      {/* Lista de livros filtrados */}
      {filteredBooks.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="body1" color="text.secondary">
            Nenhum livro encontrado para os filtros selecionados.
          </Typography>
        </Paper>
      ) : (
        filteredBooks.map((book, idx) => (
          <Card key={idx} sx={{ marginBottom: 2 }}>
            <CardContent>
              <Typography variant="h6">{book.title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {book.author} - {book.publisher} ({book.year})
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Chip
                  label={`Disciplina: ${book.course}`}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
                <Chip
                  label={`${book.semester}º Semestre`}
                  size="small"
                  color="secondary"
                  variant="outlined"
                />
              </Box>
            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
}