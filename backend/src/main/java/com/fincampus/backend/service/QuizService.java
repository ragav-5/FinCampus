
package com.fincampus.backend.service;

import com.fincampus.backend.dto.QuizRequest;
import com.fincampus.backend.entity.QuizResult;
import com.fincampus.backend.entity.Student;
import com.fincampus.backend.repository.QuizResultRepository;
import com.fincampus.backend.repository.StudentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class QuizService {

    private final QuizResultRepository quizRepository;
    private final StudentRepository studentRepository;

    public QuizService(QuizResultRepository quizRepository,
                       StudentRepository studentRepository) {
        this.quizRepository = quizRepository;
        this.studentRepository = studentRepository;
    }

    @Transactional
    public QuizResult saveQuizResult(QuizRequest request) {

        Student student = studentRepository.findById(request.studentId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Student not found"
                ));

        if (request.score() > request.totalQuestions()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Score cannot exceed total questions"
            );
        }

        QuizResult result = new QuizResult();
        result.setStudent(student);
        result.setScore(request.score());
        result.setTotalQuestions(request.totalQuestions());

        return quizRepository.save(result);
    }

    public List<QuizResult> getQuizHistory(Long studentId) {
        if (!studentRepository.existsById(studentId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Student not found"
            );
        }

        return quizRepository.findByStudent_IdOrderByAttemptedAtDesc(studentId);
    }
}
