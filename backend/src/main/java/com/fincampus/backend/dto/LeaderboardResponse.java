
package com.fincampus.backend.dto;

public record LeaderboardResponse(
        int rank,
        Long studentId,
        String fullName,
        String collegeName,
        int completedLessons,
        int quizAttempts,
        int correctAnswers,
        int totalQuestions,
        int finIQScore
) {
}
