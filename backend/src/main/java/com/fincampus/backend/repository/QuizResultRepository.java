
package com.fincampus.backend.repository;

import com.fincampus.backend.entity.QuizResult;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuizResultRepository extends JpaRepository<QuizResult, Long> {

    List<QuizResult> findByStudent_IdOrderByAttemptedAtDesc(Long studentId);
}
