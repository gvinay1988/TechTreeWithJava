package com.app.auth.dto;

public record UserProfileResponse(
        String username,
        String fullName,
        String role
) {
}
