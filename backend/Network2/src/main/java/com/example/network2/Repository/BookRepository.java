package com.example.network2.Repository;

import com.example.network2.Book.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookRepository extends JpaRepository<Book, Long> {
    List<String> findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(String title, String author);
}