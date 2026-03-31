package com.cocomo.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

public class AuthDto {

    @Data
    public static class LoginRequest {
        @NotBlank @Email
        private String email;
        @NotBlank
        private String password;
    }

    @Data
    public static class RegisterRequest {
        @NotBlank
        private String name;
        @NotBlank @Email
        private String email;
        @NotBlank
        private String password;
        private String role = "DEVELOPER";
    }

    @Data
    public static class LoginResponse {
        private String token;
        private String email;
        private String name;
        private String role;
        private Long userId;

        public LoginResponse(String token, String email, String name, String role, Long userId) {
            this.token = token;
            this.email = email;
            this.name = name;
            this.role = role;
            this.userId = userId;
        }
    }

    @Data
    public static class UserResponse {
        private Long id;
        private String name;
        private String email;
        private String role;
        private java.time.LocalDateTime createdAt;

        public UserResponse(com.cocomo.model.User user) {
            this.id = user.getId();
            this.name = user.getName();
            this.email = user.getEmail();
            this.role = user.getRole().name();
            this.createdAt = user.getCreatedAt();
        }
    }
}
