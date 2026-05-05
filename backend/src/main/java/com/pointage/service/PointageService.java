package com.pointage.service;

import com.pointage.dto.PointageRequest;
import com.pointage.dto.PointageResponse;
import com.pointage.model.Pointage;
import com.pointage.model.User;
import com.pointage.repository.PointageRepository;
import com.pointage.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PointageService {

    private final PointageRepository pointageRepository;
    private final UserRepository userRepository;

    private static final LocalTime HEURE_LIMITE_RETARD = LocalTime.of(9, 0);
    private static final double HEURES_MIN_PAR_JOUR = 8.0;

    public PointageService(PointageRepository pointageRepository, UserRepository userRepository) {
        this.pointageRepository = pointageRepository;
        this.userRepository = userRepository;
    }

    public PointageResponse pointer(PointageRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow();

        if (request.getQrCode() == null || !request.getQrCode().startsWith("QR_")) {
            throw new RuntimeException("QR Code invalide");
        }

        LocalDate today = LocalDate.now();
        Pointage pointage = pointageRepository.findByUserAndDate(user, today)
                .orElse(Pointage.builder().user(user).date(today).estValide(true).build());

        if ("ENTREE".equals(request.getType())) {
            if (pointage.getHeureEntree() != null) throw new RuntimeException("Entrée déjà enregistrée");
            LocalTime now = LocalTime.now();
            pointage.setHeureEntree(now);
            pointage.setLatitude(request.getLatitude());
            pointage.setLongitude(request.getLongitude());
            pointage.setEstEnRetard(now.isAfter(HEURE_LIMITE_RETARD));
        } else if ("SORTIE".equals(request.getType())) {
            if (pointage.getHeureEntree() == null) throw new RuntimeException("Aucune entrée enregistrée");
            pointage.setHeureSortie(LocalTime.now());
            double heures = calculerHeures(pointage.getHeureEntree(), pointage.getHeureSortie());
            pointage.setHeuresInsuffisantes(heures < HEURES_MIN_PAR_JOUR);
        }

        return toResponse(pointageRepository.save(pointage));
    }

    public List<PointageResponse> getMesPointages() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow();
        return pointageRepository.findByUser(user).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<PointageResponse> getAllPointages() {
        return pointageRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<PointageResponse> getPointagesDuJour() {
        return pointageRepository.findByDate(LocalDate.now()).stream().map(this::toResponse).collect(Collectors.toList());
    }

    private double calculerHeures(LocalTime entree, LocalTime sortie) {
        if (entree == null || sortie == null) return 0;
        return ChronoUnit.MINUTES.between(entree, sortie) / 60.0;
    }

    public PointageResponse toResponse(Pointage p) {
        return PointageResponse.builder()
                .id(p.getId()).userId(p.getUser().getId())
                .nomEmploye(p.getUser().getNom()).date(p.getDate())
                .heureEntree(p.getHeureEntree()).heureSortie(p.getHeureSortie())
                .latitude(p.getLatitude()).longitude(p.getLongitude())
                .estValide(p.getEstValide()).estEnRetard(p.getEstEnRetard())
                .heuresInsuffisantes(p.getHeuresInsuffisantes())
                .heuresTravaillees(calculerHeures(p.getHeureEntree(), p.getHeureSortie()))
                .build();
    }
}
