package com.app.auth.dto;

public record AuthResponse(
        String token,
        String tokenType,
        String username,
        String fullName,
        String role
) {
    public static AuthResponse of(String token, String username, String fullName, String role) {
        return new AuthResponse(token, "Bearer", username, fullName, role);
    }
}
