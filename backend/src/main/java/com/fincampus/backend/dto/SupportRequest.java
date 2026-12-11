package com.fincampus.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record SupportRequest(
        @NotNull Long studentId,
        @NotBlank @Size(max = 160) String subject,
        @NotBlank @Size(max = 5000) String message
) {}
