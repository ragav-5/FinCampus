
package com.fincampus.backend.service;

import com.fincampus.backend.dto.InvestmentRequest;
import com.fincampus.backend.entity.InvestmentTransaction;
import com.fincampus.backend.entity.Portfolio;
import com.fincampus.backend.entity.Student;
import com.fincampus.backend.repository.InvestmentTransactionRepository;
import com.fincampus.backend.repository.PortfolioRepository;
import com.fincampus.backend.repository.StudentRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Service
public class InvestmentService {

    private final PortfolioRepository portfolioRepository;
    private final InvestmentTransactionRepository transactionRepository;
    private final StudentRepository studentRepository;

    private static final Map<String, BigDecimal> ASSET_PRICES = Map.of(
            "TECH", new BigDecimal("120.00"),
            "BANK", new BigDecimal("85.00"),
            "GREEN", new BigDecimal("150.00"),
            "AUTO", new BigDecimal("100.00")
    );

    private static final Map<String, String> ASSET_NAMES = Map.of(
            "TECH", "Technology Fund",
            "BANK", "Banking Fund",
            "GREEN", "Green Energy Fund",
            "AUTO", "Automobile Fund"
    );

    public InvestmentService(
            PortfolioRepository portfolioRepository,
            InvestmentTransactionRepository transactionRepository,
            StudentRepository studentRepository) {

        this.portfolioRepository = portfolioRepository;
        this.transactionRepository = transactionRepository;
        this.studentRepository = studentRepository;
    }

    private Portfolio getOrCreatePortfolio(Long studentId) {

        return portfolioRepository.findByStudent_Id(studentId)
                .orElseGet(() -> {

                    Student student = studentRepository.findById(studentId)
                            .orElseThrow(() -> new ResponseStatusException(
                                    HttpStatus.NOT_FOUND,
                                    "Student not found"
                            ));

                    Portfolio portfolio = new Portfolio();
                    portfolio.setStudent(student);
                    portfolio.setCashBalance(new BigDecimal("100000.00"));

                    return portfolioRepository.save(portfolio);
                });
    }

    public Map<String, Object> getPortfolio(Long studentId) {

        Portfolio portfolio = getOrCreatePortfolio(studentId);

        List<InvestmentTransaction> transactions =
                transactionRepository
                        .findByStudent_IdOrderByTransactionDateDesc(studentId);

        return Map.of(
                "cashBalance", portfolio.getCashBalance(),
                "transactions", transactions
        );
    }

    @Transactional
    public InvestmentTransaction makeTransaction(InvestmentRequest request) {

        Portfolio portfolio = getOrCreatePortfolio(request.studentId());

        String symbol = request.assetSymbol().toUpperCase();
        String type = request.transactionType().toUpperCase();

        BigDecimal price = ASSET_PRICES.get(symbol);
        String assetName = ASSET_NAMES.get(symbol);

        if (price == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid investment asset"
            );
        }

        if (!type.equals("BUY") && !type.equals("SELL")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Transaction must be BUY or SELL"
            );
        }

        int quantity = request.quantity();

        BigDecimal totalAmount = price.multiply(
                BigDecimal.valueOf(quantity)
        );

        if (type.equals("BUY")) {

            if (portfolio.getCashBalance().compareTo(totalAmount) < 0) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Insufficient virtual balance"
                );
            }

            portfolio.setCashBalance(
                    portfolio.getCashBalance().subtract(totalAmount)
            );

        } else {

            List<InvestmentTransaction> previousTransactions =
                    transactionRepository
                            .findByStudent_IdOrderByTransactionDateDesc(
                                    request.studentId()
                            );

            int ownedQuantity = previousTransactions.stream()
                    .filter(t -> t.getAssetSymbol().equals(symbol))
                    .mapToInt(t -> t.getTransactionType()
                            == InvestmentTransaction.TransactionType.BUY
                            ? t.getQuantity()
                            : -t.getQuantity())
                    .sum();

            if (quantity > ownedQuantity) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "You do not own enough units to sell"
                );
            }

            portfolio.setCashBalance(
                    portfolio.getCashBalance().add(totalAmount)
            );
        }

        InvestmentTransaction transaction =
                new InvestmentTransaction();

        transaction.setStudent(portfolio.getStudent());
        transaction.setAssetName(assetName);
        transaction.setAssetSymbol(symbol);

        transaction.setTransactionType(
                InvestmentTransaction.TransactionType.valueOf(type)
        );

        transaction.setQuantity(quantity);
        transaction.setPricePerUnit(price);
        transaction.setTotalAmount(totalAmount);

        portfolioRepository.save(portfolio);

        return transactionRepository.save(transaction);
    }
}
