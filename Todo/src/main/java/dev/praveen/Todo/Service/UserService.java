package dev.praveen.Todo.Service;

import dev.praveen.Todo.Repository.repository;
import dev.praveen.Todo.Repository.userRepository;
import dev.praveen.Todo.model.Todo;
import dev.praveen.Todo.model.user;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service

public class UserService {
    @Autowired
    private userRepository userRepository;

    public user createUser(user user) {
        return userRepository.save(user);
    }

    public user getUserById(Long id) {
        return userRepository.findById(id).orElseThrow(() -> new RuntimeException("user not found"));
    }




}
