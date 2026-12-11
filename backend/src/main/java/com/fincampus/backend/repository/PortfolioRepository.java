
package com.fincampus.backend.repository;

import com.fincampus.backend.entity.Portfolio;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PortfolioRepository extends JpaRepository<Portfolio, Long> {

    Optional<Portfolio> findByStudent_Id(Long studentId);

}
