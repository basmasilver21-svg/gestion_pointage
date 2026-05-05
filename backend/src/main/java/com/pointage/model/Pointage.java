package com.pointage.model;

import javax.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "pointages")
public class Pointage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private LocalDate date;

    private LocalTime heureEntree;
    private LocalTime heureSortie;
    private Double latitude;
    private Double longitude;

    @Column(nullable = false)
    private Boolean estValide = true;
    private Boolean estEnRetard = false;
    private Boolean heuresInsuffisantes = false;

    public Pointage() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    public LocalTime getHeureEntree() { return heureEntree; }
    public void setHeureEntree(LocalTime heureEntree) { this.heureEntree = heureEntree; }
    public LocalTime getHeureSortie() { return heureSortie; }
    public void setHeureSortie(LocalTime heureSortie) { this.heureSortie = heureSortie; }
    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }
    public Boolean getEstValide() { return estValide; }
    public void setEstValide(Boolean estValide) { this.estValide = estValide; }
    public Boolean getEstEnRetard() { return estEnRetard; }
    public void setEstEnRetard(Boolean estEnRetard) { this.estEnRetard = estEnRetard; }
    public Boolean getHeuresInsuffisantes() { return heuresInsuffisantes; }
    public void setHeuresInsuffisantes(Boolean heuresInsuffisantes) { this.heuresInsuffisantes = heuresInsuffisantes; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private User user; private LocalDate date; private Boolean estValide = true;
        private Boolean estEnRetard = false; private Boolean heuresInsuffisantes = false;
        public Builder user(User user) { this.user = user; return this; }
        public Builder date(LocalDate date) { this.date = date; return this; }
        public Builder estValide(Boolean v) { this.estValide = v; return this; }
        public Builder estEnRetard(Boolean v) { this.estEnRetard = v; return this; }
        public Builder heuresInsuffisantes(Boolean v) { this.heuresInsuffisantes = v; return this; }
        public Pointage build() {
            Pointage p = new Pointage(); p.user = user; p.date = date;
            p.estValide = estValide; p.estEnRetard = estEnRetard;
            p.heuresInsuffisantes = heuresInsuffisantes; return p;
        }
    }
}
