package com.fincampus.backend.controller;

import com.fincampus.backend.dto.RegisterRequest;
import com.fincampus.backend.dto.ProfileUpdateRequest;
import com.fincampus.backend.dto.StudentResponse;
import com.fincampus.backend.entity.Student;
import com.fincampus.backend.service.StudentService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerStudent(
            @Valid @RequestBody RegisterRequest request) {

        try {
            Student student = studentService.registerStudent(request);

            StudentResponse response = new StudentResponse(
                    student.getId(),
                    student.getFullName(),
                    student.getEmail(),
                    student.getCollegeName()
            );

            return ResponseEntity.status(HttpStatus.CREATED).body(response);

        } catch (IllegalArgumentException exception) {
            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(exception.getMessage());
        }
    }
    @PutMapping("/{studentId}/profile")
    public ResponseEntity<StudentResponse> updateProfile(
            @PathVariable Long studentId,
            @Valid @RequestBody ProfileUpdateRequest request) {
        Student student = studentService.updateProfile(studentId, request);
        return ResponseEntity.ok(new StudentResponse(
                student.getId(), student.getFullName(), student.getEmail(), student.getCollegeName()));
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginStudent(
            @Valid @RequestBody com.fincampus.backend.dto.LoginRequest request) {

        try {
            Student student = studentService.loginStudent(
                    request.getEmail(),
                    request.getPassword()
            );

            StudentResponse response = new StudentResponse(
                    student.getId(),
                    student.getFullName(),
                    student.getEmail(),
                    student.getCollegeName()
            );

            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException exception) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(exception.getMessage());
        }
    }
}