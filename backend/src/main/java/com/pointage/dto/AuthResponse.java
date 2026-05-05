package com.pointage.dto;

public class AuthResponse {
    private String token;
    private String email;
    private String nom;
    private String role;
    private Long userId;

    public AuthResponse(String token, String email, String nom, String role, Long userId) {
        this.token = token; this.email = email; this.nom = nom;
        this.role = role; this.userId = userId;
    }

    public String getToken() { return token; }
    public String getEmail() { return email; }
    public String getNom() { return nom; }
    public String getRole() { return role; }
    public Long getUserId() { return userId; }
}
