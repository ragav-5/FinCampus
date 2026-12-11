package com.fincampus.backend.repository;

import com.fincampus.backend.entity.StudentActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentActivityRepository extends JpaRepository<StudentActivity, Long> {
    Optional<StudentActivity> findByStudent_Id(Long studentId);
}
