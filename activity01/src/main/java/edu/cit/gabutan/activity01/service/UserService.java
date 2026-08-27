package edu.cit.gabutan.activity01.service;

import edu.cit.gabutan.activity01.model.LoginRequest;
import edu.cit.gabutan.activity01.model.RegisterRequest;
import edu.cit.gabutan.activity01.model.User;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class UserService {

    private final Map<Integer, User> users = new HashMap<>();
    private int nextId = 1;

    public User register(RegisterRequest request) {
        User user = new User(
                nextId++,
                request.getName(),
                request.getEmail(),
                request.getPassword()
        );

        users.put(user.getId(), user);
        return user;
    }

    public User login(LoginRequest request) {
        return users.values().stream()
                .filter(u ->
                        u.getEmail().equals(request.getEmail()) &&
                                u.getPassword().equals(request.getPassword()))
                .findFirst()
                .orElse(null);
    }

    public User getUser(Integer id) {
        return users.get(id);
    }
}