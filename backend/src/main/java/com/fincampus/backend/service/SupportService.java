package com.fincampus.backend.service;

import com.fincampus.backend.dto.SupportRequest;
import com.fincampus.backend.entity.Student;
import com.fincampus.backend.entity.SupportTicket;
import com.fincampus.backend.repository.StudentRepository;
import com.fincampus.backend.repository.SupportTicketRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class SupportService {
    private final StudentRepository studentRepository;
    private final SupportTicketRepository ticketRepository;

    public SupportService(StudentRepository studentRepository, SupportTicketRepository ticketRepository) {
        this.studentRepository = studentRepository;
        this.ticketRepository = ticketRepository;
    }

    @Transactional
    public SupportTicket create(SupportRequest request) {
        Student student = studentRepository.findById(request.studentId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
        SupportTicket ticket = new SupportTicket();
        ticket.setStudent(student);
        ticket.setSubject(request.subject().trim());
        ticket.setMessage(request.message().trim());
        return ticketRepository.save(ticket);
    }

    @Transactional(readOnly = true)
    public List<SupportTicket> history(Long studentId) {
        if (!studentRepository.existsById(studentId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found");
        }
        return ticketRepository.findByStudent_IdOrderByCreatedAtDesc(studentId);
    }
}
