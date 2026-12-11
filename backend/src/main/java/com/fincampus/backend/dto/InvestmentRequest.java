
package com.fincampus.backend.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record InvestmentRequest(

        @NotNull
        Long studentId,

        @NotBlank
        String assetSymbol,

        @NotBlank
        String transactionType,

        @NotNull
        @Min(1)
        Integer quantity

) {
}
