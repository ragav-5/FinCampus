
package com.fincampus.backend.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record QuizRequest(
        @NotNull Long studentId,
        @NotNull @Min(0) Integer score,
        @NotNull @Min(1) Integer totalQuestions
) {}
