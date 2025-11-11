package com.dashboard.repository;

import com.dashboard.model.Todo;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface TodoRepository extends MongoRepository<Todo, String> {
    List<Todo> findByStudentIdAndDate(String studentId, LocalDate date);
    List<Todo> findByStudentId(String studentId);
}

