package dev.praveen.Todo;

import dev.praveen.Todo.model.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
    public interface repository extends JpaRepository<Todo, Long> {

    }

