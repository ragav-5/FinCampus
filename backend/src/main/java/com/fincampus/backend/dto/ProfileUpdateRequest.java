package com.fincampus.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ProfileUpdateRequest(
        @NotBlank(message = "Full name is required")
        @Size(max = 100, message = "Full name must be 100 characters or fewer")
        String fullName,
        @Size(max = 150, message = "College name must be 150 characters or fewer")
        String collegeName
) {}
