package com.example.network2.Repository;

import com.example.network2.Loan.Loan;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LoanRepository extends JpaRepository<Loan, Long> {
    List<Loan> findByUserId(Long userId);
    List<Loan> findByBookIdAndReturnDateIsNull(Long bookId);
}