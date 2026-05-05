package com.pointage.dto;

import com.pointage.model.Conge;
import java.time.LocalDate;

public class CongeRequest {
    private LocalDate dateDebut;
    private LocalDate dateFin;
    private Conge.TypeConge type;
    private String motif;

    public LocalDate getDateDebut() { return dateDebut; }
    public void setDateDebut(LocalDate dateDebut) { this.dateDebut = dateDebut; }
    public LocalDate getDateFin() { return dateFin; }
    public void setDateFin(LocalDate dateFin) { this.dateFin = dateFin; }
    public Conge.TypeConge getType() { return type; }
    public void setType(Conge.TypeConge type) { this.type = type; }
    public String getMotif() { return motif; }
    public void setMotif(String motif) { this.motif = motif; }
}
