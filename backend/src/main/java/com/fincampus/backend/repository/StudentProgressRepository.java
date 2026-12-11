
package com.fincampus.backend.repository;

import com.fincampus.backend.entity.StudentProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface StudentProgressRepository
        extends JpaRepository<StudentProgress, Long> {

    List<StudentProgress> findByStudent_Id(Long studentId);

    Optional<StudentProgress> findByStudent_IdAndLesson_Id(
            Long studentId,
            Long lessonId
    );
}
