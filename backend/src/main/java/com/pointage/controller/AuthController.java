package com.pointage.controller;

import com.pointage.dto.AuthRequest;
import com.pointage.dto.AuthResponse;
import com.pointage.model.User;
import com.pointage.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        User.Role role = "ROLE_ADMIN".equals(body.get("role")) ? User.Role.ROLE_ADMIN : User.Role.ROLE_EMPLOYE;
        User user = authService.register(body.get("nom"), body.get("email"), body.get("password"), role);
        Map<String, Object> res = new HashMap<>();
        res.put("message", "Utilisateur créé");
        res.put("id", user.getId());
        return ResponseEntity.ok(res);
    }
}
