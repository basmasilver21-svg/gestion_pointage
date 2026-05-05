package com.pointage.config;

import com.pointage.model.User;
import com.pointage.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@example.com")) {
            userRepository.save(User.builder()
                    .nom("Administrateur").email("admin@example.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(User.Role.ROLE_ADMIN).build());
        }
        if (!userRepository.existsByEmail("employe@pointage.com")) {
            userRepository.save(User.builder()
                    .nom("Jean Dupont").email("employe@pointage.com")
                    .password(passwordEncoder.encode("employe123"))
                    .role(User.Role.ROLE_EMPLOYE).build());
        }
    }
}
