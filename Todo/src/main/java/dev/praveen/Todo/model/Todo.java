package dev.praveen.Todo.model;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

import lombok.*;

@Entity
@Data
public class Todo {
    @Id
    @GeneratedValue
    Long id;

    @Schema(name = "title", example = "Complete Spring Boot")
    String title;

    String description;
    Boolean isCompleted;
}
