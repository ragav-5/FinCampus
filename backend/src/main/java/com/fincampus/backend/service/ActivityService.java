package com.fincampus.backend.service;

import com.fincampus.backend.dto.ActivityResponse;
import com.fincampus.backend.entity.Student;
import com.fincampus.backend.entity.StudentActivity;
import com.fincampus.backend.repository.StudentActivityRepository;
import com.fincampus.backend.repository.StudentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;

@Service
public class ActivityService {
    private final StudentActivityRepository activityRepository;
    private final StudentRepository studentRepository;

    public ActivityService(StudentActivityRepository activityRepository,
                           StudentRepository studentRepository) {
        this.activityRepository = activityRepository;
        this.studentRepository = studentRepository;
    }

    @Transactional
    public ActivityResponse checkIn(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
        StudentActivity activity = activityRepository.findByStudent_Id(studentId).orElseGet(() -> {
            StudentActivity fresh = new StudentActivity();
            fresh.setStudent(student);
            return fresh;
        });

        LocalDate today = LocalDate.now();
        LocalDate previous = activity.getLastActiveDate();
        int streak = activity.getCurrentStreak() == null ? 0 : activity.getCurrentStreak();

        if (previous == null) {
            streak = 1;
        } else if (previous.isBefore(today)) {
            streak = previous.equals(today.minusDays(1)) ? streak + 1 : 1;
        }

        activity.setCurrentStreak(streak);
        activity.setLongestStreak(Math.max(
                activity.getLongestStreak() == null ? 0 : activity.getLongestStreak(), streak));
        activity.setLastActiveDate(today);
        activityRepository.save(activity);
        return toResponse(studentId, activity);
    }

    @Transactional(readOnly = true)
    public ActivityResponse getActivity(Long studentId) {
        if (!studentRepository.existsById(studentId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found");
        }
        StudentActivity activity = activityRepository.findByStudent_Id(studentId).orElse(null);
        if (activity == null) return new ActivityResponse(studentId, 0, 0, null);
        return toResponse(studentId, activity);
    }

    private ActivityResponse toResponse(Long studentId, StudentActivity activity) {
        return new ActivityResponse(studentId,
                activity.getCurrentStreak() == null ? 0 : activity.getCurrentStreak(),
                activity.getLongestStreak() == null ? 0 : activity.getLongestStreak(),
                activity.getLastActiveDate());
    }
}
