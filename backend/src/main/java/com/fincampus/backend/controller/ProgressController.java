
package com.fincampus.backend.controller;

import com.fincampus.backend.dto.ProgressResponse;
import com.fincampus.backend.service.ProgressService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "http://localhost:5173")
public class ProgressController {

    private final ProgressService progressService;

    public ProgressController(ProgressService progressService) {
        this.progressService = progressService;
    }

    @GetMapping("/{studentId}")
    public ProgressResponse getProgress(
            @PathVariable Long studentId) {

        return progressService.getProgress(studentId);
    }

    @PostMapping("/{studentId}/lessons/{lessonId}/complete")
    public ProgressResponse completeLesson(
            @PathVariable Long studentId,
            @PathVariable Long lessonId) {

        return progressService.completeLesson(
                studentId, lessonId
        );
    }
}
