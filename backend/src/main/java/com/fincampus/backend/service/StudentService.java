package com.fincampus.backend.service;

import com.fincampus.backend.dto.RegisterRequest;
import com.fincampus.backend.dto.ProfileUpdateRequest;
import com.fincampus.backend.entity.Student;
import com.fincampus.backend.repository.StudentRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public StudentService(
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder) {

        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Student registerStudent(RegisterRequest request) {

        if (studentRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException(
                    "Email is already registered"
            );
        }

        Student student = new Student();

        student.setFullName(request.getFullName());
        student.setEmail(request.getEmail());
        student.setPassword(
                passwordEncoder.encode(request.getPassword())
        );
        student.setCollegeName(request.getCollegeName());

        return studentRepository.save(student);
    }

    public Student updateProfile(Long studentId, ProfileUpdateRequest request) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Student not found"));
        student.setFullName(request.fullName().trim());
        student.setCollegeName(request.collegeName() == null ? "" : request.collegeName().trim());
        return studentRepository.save(student);
    }

    public Student loginStudent(String email, String password) {

        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Invalid email or password")
                );

        if (!passwordEncoder.matches(password, student.getPassword())) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        return student;
    }
}