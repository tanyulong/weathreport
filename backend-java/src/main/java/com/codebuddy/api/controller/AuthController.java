package com.codebuddy.api.controller;

import com.codebuddy.api.dto.UserDto;
import com.codebuddy.api.dto.UserRegistrationRequest;
import com.codebuddy.api.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<UserDto> registerUser(@RequestBody UserRegistrationRequest request) {
        try {
            UserDto userDto = userService.createUser(request);
            return new ResponseEntity<>(userDto, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(HttpStatus.CONFLICT);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestParam String email, @RequestParam String password) {
        // This would normally validate the credentials and return a JWT token
        // For now, returning a placeholder response
        if (userService.existsByEmail(email)) {
            // In a real implementation, you would verify the password and generate a token
            return ResponseEntity.ok().body("Login successful");
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        // Logout functionality - would normally invalidate the token
        return ResponseEntity.ok().build();
    }
}