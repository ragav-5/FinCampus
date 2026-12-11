
package com.fincampus.backend.controller;

import com.fincampus.backend.dto.QuizRequest;
import com.fincampus.backend.entity.QuizResult;
import com.fincampus.backend.service.QuizService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz")
@CrossOrigin(origins = "http://localhost:5173")
public class QuizController {

    private final QuizService quizService;

    public QuizController(QuizService quizService) {
        this.quizService = quizService;
    }

    @PostMapping("/submit")
    public QuizResult submitQuiz(@Valid @RequestBody QuizRequest request) {
        return quizService.saveQuizResult(request);
    }

    @GetMapping("/history/{studentId}")
    public List<QuizResult> getQuizHistory(@PathVariable Long studentId) {
        return quizService.getQuizHistory(studentId);
    }
}
