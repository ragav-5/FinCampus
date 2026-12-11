
package com.fincampus.backend.service;

import com.fincampus.backend.dto.LeaderboardResponse;
import com.fincampus.backend.entity.QuizResult;
import com.fincampus.backend.entity.Student;
import com.fincampus.backend.entity.StudentProgress;
import com.fincampus.backend.repository.QuizResultRepository;
import com.fincampus.backend.repository.StudentProgressRepository;
import com.fincampus.backend.repository.StudentRepository;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class LeaderboardService {

    private final StudentRepository studentRepository;
    private final StudentProgressRepository progressRepository;
    private final QuizResultRepository quizRepository;

    public LeaderboardService(
            StudentRepository studentRepository,
            StudentProgressRepository progressRepository,
            QuizResultRepository quizRepository) {

        this.studentRepository = studentRepository;
        this.progressRepository = progressRepository;
        this.quizRepository = quizRepository;
    }

    public List<LeaderboardResponse> getLeaderboard() {

        List<LeaderboardResponse> results = new ArrayList<>();

        List<Student> students = studentRepository.findAll();

        for (Student student : students) {

            List<StudentProgress> progress =
                    progressRepository.findByStudent_Id(student.getId());

            int completedLessons = 0;
            int lessonPoints = 0;

            for (StudentProgress item : progress) {

                if (Boolean.TRUE.equals(item.getCompleted())) {

                    completedLessons++;

                    if (item.getLesson() != null &&
                            item.getLesson().getPoints() != null) {

                        lessonPoints += item.getLesson().getPoints();
                    }
                }
            }

            List<QuizResult> quizzes =
                    quizRepository.findByStudent_IdOrderByAttemptedAtDesc(
                            student.getId()
                    );

            int quizAttempts = quizzes.size();
            int correctAnswers = 0;
            int totalQuestions = 0;

            for (QuizResult quiz : quizzes) {

                correctAnswers += quiz.getScore();
                totalQuestions += quiz.getTotalQuestions();
            }

            int quizPoints = correctAnswers * 20;
            int finIQScore = lessonPoints + quizPoints;

            results.add(new LeaderboardResponse(
                    0,
                    student.getId(),
                    student.getFullName(),
                    student.getCollegeName(),
                    completedLessons,
                    quizAttempts,
                    correctAnswers,
                    totalQuestions,
                    finIQScore
            ));
        }

        results.sort(
                Comparator.comparingInt(
                                LeaderboardResponse::finIQScore
                        ).reversed()
                        .thenComparing(LeaderboardResponse::fullName)
        );

        List<LeaderboardResponse> rankedResults = new ArrayList<>();

        for (int i = 0; i < results.size(); i++) {

            LeaderboardResponse item = results.get(i);

            rankedResults.add(new LeaderboardResponse(
                    i + 1,
                    item.studentId(),
                    item.fullName(),
                    item.collegeName(),
                    item.completedLessons(),
                    item.quizAttempts(),
                    item.correctAnswers(),
                    item.totalQuestions(),
                    item.finIQScore()
            ));
        }

        return rankedResults;
    }
}
