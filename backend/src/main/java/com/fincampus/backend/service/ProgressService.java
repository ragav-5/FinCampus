
package com.fincampus.backend.service;

import com.fincampus.backend.dto.ProgressResponse;
import com.fincampus.backend.entity.*;
import com.fincampus.backend.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class ProgressService {

    private final StudentRepository studentRepository;
    private final LessonRepository lessonRepository;
    private final StudentProgressRepository progressRepository;

    public ProgressService(
            StudentRepository studentRepository,
            LessonRepository lessonRepository,
            StudentProgressRepository progressRepository) {

        this.studentRepository = studentRepository;
        this.lessonRepository = lessonRepository;
        this.progressRepository = progressRepository;
    }

    public ProgressResponse getProgress(Long studentId) {

        if (!studentRepository.existsById(studentId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Student not found"
            );
        }

        List<Lesson> lessons = lessonRepository.findAll()
                .stream()
                .sorted((a, b) -> a.getId().compareTo(b.getId()))
                .toList();

        List<StudentProgress> progress =
                progressRepository.findByStudent_Id(studentId);

        Set<Long> completedIds = progress.stream()
                .filter(p -> Boolean.TRUE.equals(p.getCompleted()))
                .map(p -> p.getLesson().getId())
                .collect(Collectors.toSet());

        Map<Long, Lesson> lessonMap = lessons.stream()
                .collect(Collectors.toMap(Lesson::getId, lesson -> lesson));

        int totalPoints = completedIds.stream()
                .map(lessonMap::get)
                .filter(java.util.Objects::nonNull)
                .mapToInt(lesson -> lesson.getPoints() == null
                        ? 0 : lesson.getPoints())
                .sum();

        List<ProgressResponse.LessonProgressItem> items =
                lessons.stream()
                        .map(lesson ->
                                new ProgressResponse.LessonProgressItem(
                                        lesson.getId(),
                                        lesson.getTitle(),
                                        lesson.getDescription(),
                                        lesson.getPoints(),
                                        completedIds.contains(lesson.getId())
                                )
                        )
                        .toList();

        return new ProgressResponse(
                items,
                completedIds.stream().sorted().toList(),
                totalPoints
        );
    }

    @Transactional
    public ProgressResponse completeLesson(
            Long studentId,
            Long lessonId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Student not found"
                ));

        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Lesson not found"
                ));

        StudentProgress progress = progressRepository
                .findByStudent_IdAndLesson_Id(studentId, lessonId)
                .orElseGet(StudentProgress::new);

        if (!Boolean.TRUE.equals(progress.getCompleted())) {
            progress.setStudent(student);
            progress.setLesson(lesson);
            progress.setCompleted(true);
            progress.setCompletedAt(LocalDateTime.now());

            progressRepository.save(progress);
        }

        return getProgress(studentId);
    }
}
