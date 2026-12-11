package com.fincampus.backend.dto;

public class StudentResponse {

    private Long id;
    private String fullName;
    private String email;
    private String collegeName;

    public StudentResponse(Long id, String fullName, String email, String collegeName) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.collegeName = collegeName;
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getCollegeName() {
        return collegeName;
    }
}