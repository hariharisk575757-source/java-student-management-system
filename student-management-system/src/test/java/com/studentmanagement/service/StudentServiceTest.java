package com.studentmanagement.service;

import com.studentmanagement.model.Student;
import com.studentmanagement.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    private Student testStudent;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        testStudent = new Student(1L, "John", "Doe", "john@example.com", "1234567890", 25, "Computer Science");
    }

    @Test
    void testGetAllStudents() {
        List<Student> students = Arrays.asList(testStudent);
        when(studentRepository.findAll()).thenReturn(students);

        List<Student> result = studentService.getAllStudents();

        assertEquals(1, result.size());
        assertEquals("John", result.get(0).getFirstName());
        verify(studentRepository, times(1)).findAll();
    }

    @Test
    void testGetStudentById_Found() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(testStudent));

        Optional<Student> result = studentService.getStudentById(1L);

        assertTrue(result.isPresent());
        assertEquals("John", result.get().getFirstName());
        verify(studentRepository, times(1)).findById(1L);
    }

    @Test
    void testGetStudentById_NotFound() {
        when(studentRepository.findById(1L)).thenReturn(Optional.empty());

        Optional<Student> result = studentService.getStudentById(1L);

        assertFalse(result.isPresent());
        verify(studentRepository, times(1)).findById(1L);
    }

    @Test
    void testCreateStudent() {
        when(studentRepository.existsByEmail(testStudent.getEmail())).thenReturn(false);
        when(studentRepository.save(testStudent)).thenReturn(testStudent);

        Student result = studentService.createStudent(testStudent);

        assertNotNull(result);
        assertEquals("John", result.getFirstName());
        verify(studentRepository, times(1)).save(testStudent);
    }

    @Test
    void testCreateStudent_EmailExists() {
        when(studentRepository.existsByEmail(testStudent.getEmail())).thenReturn(true);

        assertThrows(RuntimeException.class, () -> {
            studentService.createStudent(testStudent);
        });
    }

    @Test
    void testDeleteStudent() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(testStudent));
        doNothing().when(studentRepository).delete(testStudent);

        studentService.deleteStudent(1L);

        verify(studentRepository, times(1)).delete(testStudent);
    }

    @Test
    void testSearchStudents() {
        List<Student> students = Arrays.asList(testStudent);
        when(studentRepository.findByFirstNameContainingOrLastNameContaining("John", "John"))
                .thenReturn(students);

        List<Student> result = studentService.searchStudents("John");

        assertEquals(1, result.size());
        verify(studentRepository, times(1))
                .findByFirstNameContainingOrLastNameContaining("John", "John");
    }
}
