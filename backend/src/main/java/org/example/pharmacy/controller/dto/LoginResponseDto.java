package org.example.pharmacy.controller.dto;

import org.example.pharmacy.infrastructure.entity.Role;

public class LoginResponseDto {

    private String token;
    private Role role;

    public LoginResponseDto(String token, Role role) {
        this.token = token;
        this.role = role;

    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }
}