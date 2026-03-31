package com.cocomo.service;

import com.cocomo.dto.AuthDto;
import com.cocomo.model.User;
import com.cocomo.repository.UserRepository;
import com.cocomo.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthDto.LoginResponse login(AuthDto.LoginRequest req) {
        User user = userRepository.findByEmail(req.getEmail())
            .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name(), user.getId());
        return new AuthDto.LoginResponse(token, user.getEmail(), user.getName(), user.getRole().name(), user.getId());
    }

    public AuthDto.LoginResponse register(AuthDto.RegisterRequest req) {
        if (userRepository.existsByEmail(req.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        User.Role role;
        try { role = User.Role.valueOf(req.getRole().toUpperCase()); }
        catch (Exception e) { role = User.Role.DEVELOPER; }

        User user = User.builder()
            .name(req.getName())
            .email(req.getEmail())
            .password(passwordEncoder.encode(req.getPassword()))
            .role(role)
            .build();

        user = userRepository.save(user);
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name(), user.getId());
        return new AuthDto.LoginResponse(token, user.getEmail(), user.getName(), user.getRole().name(), user.getId());
    }

    public List<AuthDto.UserResponse> findAllUsers() {
        return userRepository.findAll().stream()
            .map(AuthDto.UserResponse::new)
            .collect(Collectors.toList());
    }
}
