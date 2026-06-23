package com.example.network2.Loan;

import com.example.network2.Book.Book;
import com.example.network2.Repository.BookRepository;
import com.example.network2.Repository.LoanRepository;
import com.example.network2.Repository.UserRepository;
import com.example.network2.UserAndExeptions.User;
import com.example.network2.UserAndExeptions.UserNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class LoanService {
    private final LoanRepository loanRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    public LoanService(LoanRepository loanRepository, BookRepository bookRepository, UserRepository userRepository) {
        this.loanRepository = loanRepository;
        this.bookRepository = bookRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public Loan requestLoan(String username, Long bookId) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UserNotFoundException("User not found"));
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        if (book.getAvailableCopies() <= 0) {
            throw new RuntimeException("No copies available");
        }

        Loan loan = new Loan();
        loan.setUser(user);
        loan.setBook(book);
        loan.setLoanDate(LocalDate.now());
        loan.setStatus("PENDING");

        return loanRepository.save(loan);
    }

    public List<Loan> getAllLoans() {
        return loanRepository.findAll();
    }

    public List<Loan> getMyLoans(String username) {
        return loanRepository.findAll().stream()
                .filter(loan -> loan.getUser() != null && username.equals(loan.getUser().getUsername()))
                .collect(Collectors.toList());
    }

    @Transactional
    public Loan updateLoanStatus(Long loanId, String newStatus) {
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found"));
        Book book = loan.getBook();

        if ("APPROVED".equals(newStatus) && "PENDING".equals(loan.getStatus())) {
            if (book.getAvailableCopies() > 0) {
                book.setAvailableCopies(book.getAvailableCopies() - 1);
                bookRepository.save(book);
                loan.setDueDate(LocalDate.now().plusDays(14));
            } else {
                throw new RuntimeException("No copies available");
            }
        } else if ("RETURNED".equals(newStatus) && "APPROVED".equals(loan.getStatus())) {
            book.setAvailableCopies(book.getAvailableCopies() + 1);
            bookRepository.save(book);
            loan.setReturnDate(LocalDate.now());
        }

        loan.setStatus(newStatus);
        return loanRepository.save(loan);
    }

    @Transactional
    public void deleteLoan(Long loanId) {
        loanRepository.deleteById(loanId);
    }
}