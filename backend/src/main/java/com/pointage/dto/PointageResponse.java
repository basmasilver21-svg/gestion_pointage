package com.pointage.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public class PointageResponse {
    private Long id;
    private Long userId;
    private String nomEmploye;
    private LocalDate date;
    private LocalTime heureEntree;
    private LocalTime heureSortie;
    private Double latitude;
    private Double longitude;
    private Boolean estValide;
    private Boolean estEnRetard;
    private Boolean heuresInsuffisantes;
    private Double heuresTravaillees;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public String getNomEmploye() { return nomEmploye; }
    public void setNomEmploye(String nomEmploye) { this.nomEmploye = nomEmploye; }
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
    public Double getHeuresTravaillees() { return heuresTravaillees; }
    public void setHeuresTravaillees(Double heuresTravaillees) { this.heuresTravaillees = heuresTravaillees; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final PointageResponse r = new PointageResponse();
        public Builder id(Long v) { r.id = v; return this; }
        public Builder userId(Long v) { r.userId = v; return this; }
        public Builder nomEmploye(String v) { r.nomEmploye = v; return this; }
        public Builder date(LocalDate v) { r.date = v; return this; }
        public Builder heureEntree(LocalTime v) { r.heureEntree = v; return this; }
        public Builder heureSortie(LocalTime v) { r.heureSortie = v; return this; }
        public Builder latitude(Double v) { r.latitude = v; return this; }
        public Builder longitude(Double v) { r.longitude = v; return this; }
        public Builder estValide(Boolean v) { r.estValide = v; return this; }
        public Builder estEnRetard(Boolean v) { r.estEnRetard = v; return this; }
        public Builder heuresInsuffisantes(Boolean v) { r.heuresInsuffisantes = v; return this; }
        public Builder heuresTravaillees(Double v) { r.heuresTravaillees = v; return this; }
        public PointageResponse build() { return r; }
    }
}
