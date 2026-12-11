
package com.fincampus.backend.dto;

import java.util.List;

public record ProgressResponse(
        List<LessonProgressItem> lessons,
        List<Long> completedLessonIds,
        int totalPoints
) {
    public record LessonProgressItem(
            Long id,
            String title,
            String description,
            Integer points,
            boolean completed
    ) {
    }
}
