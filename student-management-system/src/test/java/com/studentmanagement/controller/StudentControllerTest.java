package com.studentmanagement.controller;

import com.studentmanagement.model.Student;
import com.studentmanagement.service.StudentService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class StudentControllerTest {

    @Mock
    private StudentService studentService;

    @InjectMocks
    private StudentController studentController;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testGetAllStudents() {
        List<Student> students = Arrays.asList(
            new Student(1L, "John", "Doe", "john@example.com", "1234567890", 25, "Computer Science"),
            new Student(2L, "Jane", "Smith", "jane@example.com", "0987654321", 23, "Mathematics")
        );

        when(studentService.getAllStudents()).thenReturn(students);

        ResponseEntity<List<Student>> response = studentController.getAllStudents();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(2, response.getBody().size());
        verify(studentService, times(1)).getAllStudents();
    }

    @Test
    void testGetStudentById_Found() {
        Student student = new Student(1L, "John", "Doe", "john@example.com", "1234567890", 25, "Computer Science");

        when(studentService.getStudentById(1L)).thenReturn(Optional.of(student));

        ResponseEntity<Student> response = studentController.getStudentById(1L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("John", response.getBody().getFirstName());
        verify(studentService, times(1)).getStudentById(1L);
    }

    @Test
    void testGetStudentById_NotFound() {
        when(studentService.getStudentById(1L)).thenReturn(Optional.empty());

        ResponseEntity<Student> response = studentController.getStudentById(1L);

        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
        verify(studentService, times(1)).getStudentById(1L);
    }

    @Test
    void testCreateStudent() {
        Student student = new Student(null, "John", "Doe", "john@example.com", "1234567890", 25, "Computer Science");
        Student createdStudent = new Student(1L, "John", "Doe", "john@example.com", "1234567890", 25, "Computer Science");

        when(studentService.existsByEmail(student.getEmail())).thenReturn(false);
        when(studentService.createStudent(student)).thenReturn(createdStudent);

        ResponseEntity<?> response = studentController.createStudent(student);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertEquals(1L, ((Student) response.getBody()).getId());
        verify(studentService, times(1)).createStudent(student);
    }

    @Test
    void testDeleteStudent() {
        doNothing().when(studentService).deleteStudent(1L);

        ResponseEntity<?> response = studentController.deleteStudent(1L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        verify(studentService, times(1)).deleteStudent(1L);
    }
}
