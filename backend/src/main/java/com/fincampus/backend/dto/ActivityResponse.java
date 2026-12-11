package com.fincampus.backend.dto;

import java.time.LocalDate;

public record ActivityResponse(
        Long studentId,
        int currentStreak,
        int longestStreak,
        LocalDate lastActiveDate
) {}
