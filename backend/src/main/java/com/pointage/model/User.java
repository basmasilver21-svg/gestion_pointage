package com.pointage.model;

import javax.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.List;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nom;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    private List<Pointage> pointages;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    private List<Conge> conges;

    public enum Role { ROLE_ADMIN, ROLE_EMPLOYE }

    public User() {}

    public User(Long id, String nom, String email, String password, Role role) {
        this.id = id; this.nom = nom; this.email = email;
        this.password = password; this.role = role;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    @JsonIgnore
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    @JsonIgnore
    public List<Pointage> getPointages() { return pointages; }
    @JsonIgnore
    public List<Conge> getConges() { return conges; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private Long id; private String nom; private String email;
        private String password; private Role role;
        public Builder id(Long id) { this.id = id; return this; }
        public Builder nom(String nom) { this.nom = nom; return this; }
        public Builder email(String email) { this.email = email; return this; }
        public Builder password(String password) { this.password = password; return this; }
        public Builder role(Role role) { this.role = role; return this; }
        public User build() {
            User u = new User(); u.id = id; u.nom = nom; u.email = email;
            u.password = password; u.role = role; return u;
        }
    }
}
