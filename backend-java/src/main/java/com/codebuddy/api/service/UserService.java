package com.codebuddy.api.service;

import com.codebuddy.api.dto.UserDto;
import com.codebuddy.api.dto.UserRegistrationRequest;
import com.codebuddy.api.model.User;

import java.util.List;
import java.util.Optional;

public interface UserService {
    List<UserDto> getAllUsers();
    Optional<UserDto> getUserById(Long id);
    Optional<UserDto> getUserByEmail(String email);
    UserDto createUser(UserRegistrationRequest request);
    UserDto updateUser(Long id, User updatedUserDetails);
    void deleteUser(Long id);
    boolean existsByEmail(String email);
}