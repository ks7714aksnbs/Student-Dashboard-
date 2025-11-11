package com.dashboard.service;

import com.dashboard.model.Todo;
import com.dashboard.repository.TodoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class TodoService {

    @Autowired
    private TodoRepository todoRepository;

    public List<Todo> getTodosByStudentId(String studentId) {
        return todoRepository.findByStudentId(studentId);
    }

    public List<Todo> getTodosByDate(String studentId, LocalDate date) {
        return todoRepository.findByStudentIdAndDate(studentId, date);
    }

    public Todo createTodo(Todo todo) {
        return todoRepository.save(todo);
    }

    public Todo updateTodo(String id, Todo todo) {
        Todo existing = todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));
        existing.setTask(todo.getTask());
        existing.setDate(todo.getDate());
        existing.setCompleted(todo.isCompleted());
        return todoRepository.save(existing);
    }

    public void deleteTodo(String id) {
        todoRepository.deleteById(id);
    }

    public Todo toggleTodo(String id) {
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));
        todo.setCompleted(!todo.isCompleted());
        return todoRepository.save(todo);
    }
}

