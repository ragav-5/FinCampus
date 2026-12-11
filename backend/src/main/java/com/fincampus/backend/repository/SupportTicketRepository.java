package com.fincampus.backend.repository;

import com.fincampus.backend.entity.SupportTicket;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SupportTicketRepository extends JpaRepository<SupportTicket, Long> {
    List<SupportTicket> findByStudent_IdOrderByCreatedAtDesc(Long studentId);
}
