
package com.fincampus.backend.repository;

import com.fincampus.backend.entity.InvestmentTransaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InvestmentTransactionRepository
        extends JpaRepository<InvestmentTransaction, Long> {

    List<InvestmentTransaction> findByStudent_IdOrderByTransactionDateDesc(
            Long studentId
    );
}
