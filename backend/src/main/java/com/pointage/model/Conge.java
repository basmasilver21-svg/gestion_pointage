package com.pointage.model;

import javax.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDate;

@Entity
@Table(name = "conges")
public class Conge {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnoreProperties({"pointages", "conges", "password"})
    private User user;

    @Column(nullable = false)
    private LocalDate dateDebut;

    @Column(nullable = false)
    private LocalDate dateFin;

    @Enumerated(EnumType.STRING)
    private TypeConge type;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatutConge statut = StatutConge.EN_ATTENTE;

    private String motif;

    public enum TypeConge { ANNUEL, MALADIE, SANS_SOLDE, MATERNITE, AUTRE }
    public enum StatutConge { EN_ATTENTE, VALIDE, REFUSE }

    public Conge() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public LocalDate getDateDebut() { return dateDebut; }
    public void setDateDebut(LocalDate dateDebut) { this.dateDebut = dateDebut; }
    public LocalDate getDateFin() { return dateFin; }
    public void setDateFin(LocalDate dateFin) { this.dateFin = dateFin; }
    public TypeConge getType() { return type; }
    public void setType(TypeConge type) { this.type = type; }
    public StatutConge getStatut() { return statut; }
    public void setStatut(StatutConge statut) { this.statut = statut; }
    public String getMotif() { return motif; }
    public void setMotif(String motif) { this.motif = motif; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private User user; private LocalDate dateDebut; private LocalDate dateFin;
        private TypeConge type; private StatutConge statut = StatutConge.EN_ATTENTE; private String motif;
        public Builder user(User user) { this.user = user; return this; }
        public Builder dateDebut(LocalDate d) { this.dateDebut = d; return this; }
        public Builder dateFin(LocalDate d) { this.dateFin = d; return this; }
        public Builder type(TypeConge t) { this.type = t; return this; }
        public Builder statut(StatutConge s) { this.statut = s; return this; }
        public Builder motif(String m) { this.motif = m; return this; }
        public Conge build() {
            Conge c = new Conge(); c.user = user; c.dateDebut = dateDebut;
            c.dateFin = dateFin; c.type = type; c.statut = statut; c.motif = motif; return c;
        }
    }
}
