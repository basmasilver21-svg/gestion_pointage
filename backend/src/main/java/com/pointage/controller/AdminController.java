package com.pointage.controller;

import com.pointage.dto.DashboardStats;
import com.pointage.dto.PointageResponse;
import com.pointage.model.User;
import com.pointage.repository.PointageRepository;
import com.pointage.repository.CongeRepository;
import com.pointage.repository.UserRepository;
import com.pointage.service.DashboardService;
import com.pointage.service.PointageService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
public class AdminController {

    private final DashboardService dashboardService;
    private final PointageService pointageService;
    private final UserRepository userRepository;
    private final PointageRepository pointageRepository;
    private final CongeRepository congeRepository;

    public AdminController(DashboardService dashboardService,
                           PointageService pointageService,
                           UserRepository userRepository,
                           PointageRepository pointageRepository,
                           CongeRepository congeRepository) {
        this.dashboardService = dashboardService;
        this.pointageService = pointageService;
        this.userRepository = userRepository;
        this.pointageRepository = pointageRepository;
        this.congeRepository = congeRepository;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStats> getDashboard() {
        return ResponseEntity.ok(dashboardService.getStats());
    }

    @GetMapping("/pointages")
    public ResponseEntity<List<PointageResponse>> getAllPointages() {
        return ResponseEntity.ok(pointageService.getAllPointages());
    }

    @GetMapping("/employes")
    public ResponseEntity<List<User>> getEmployes() {
        return ResponseEntity.ok(
            userRepository.findAll().stream()
                .filter(u -> u.getRole() == User.Role.ROLE_EMPLOYE)
                .collect(Collectors.toList())
        );
    }

    @GetMapping("/presents")
    public ResponseEntity<List<PointageResponse>> getPresentsAujourdhui() {
        return ResponseEntity.ok(pointageService.getPointagesDuJour());
    }

    @GetMapping("/retards")
    public ResponseEntity<List<PointageResponse>> getRetardsAujourdhui() {
        return ResponseEntity.ok(
            pointageService.getPointagesDuJour().stream()
                .filter(p -> Boolean.TRUE.equals(p.getEstEnRetard()))
                .collect(Collectors.toList())
        );
    }

    @GetMapping("/rapport")
    public ResponseEntity<List<Map<String, Object>>> getRapport(
            @RequestParam(required = false) String dateDebut,
            @RequestParam(required = false) String dateFin) {

        LocalDate debut = dateDebut != null ? LocalDate.parse(dateDebut) : LocalDate.now().withDayOfMonth(1);
        LocalDate fin = dateFin != null ? LocalDate.parse(dateFin) : LocalDate.now();

        List<User> employes = userRepository.findAll().stream()
                .filter(u -> u.getRole() == User.Role.ROLE_EMPLOYE)
                .collect(Collectors.toList());

        List<Map<String, Object>> rapport = new ArrayList<>();

        for (User employe : employes) {
            LocalDate current = debut;
            while (!current.isAfter(fin)) {
                com.pointage.model.Pointage p = pointageRepository
                        .findByUserAndDate(employe, current).orElse(null);

                Map<String, Object> ligne = new HashMap<>();
                ligne.put("nom", employe.getNom());
                ligne.put("email", employe.getEmail());
                ligne.put("date", current.toString());

                if (p != null) {
                    ligne.put("heureEntree", p.getHeureEntree() != null ? p.getHeureEntree().toString() : "--");
                    ligne.put("heureSortie", p.getHeureSortie() != null ? p.getHeureSortie().toString() : "--");
                    ligne.put("estEnRetard", p.getEstEnRetard());
                    ligne.put("heuresInsuffisantes", p.getHeuresInsuffisantes());
                    if (p.getHeureEntree() != null && p.getHeureSortie() != null) {
                        long min = java.time.temporal.ChronoUnit.MINUTES.between(p.getHeureEntree(), p.getHeureSortie());
                        ligne.put("heuresTravaillees", Math.round(min / 60.0 * 10.0) / 10.0);
                    } else {
                        ligne.put("heuresTravaillees", 0);
                    }
                    ligne.put("statut", Boolean.TRUE.equals(p.getEstEnRetard()) ? "RETARD" : "PRESENT");
                } else {
                    ligne.put("heureEntree", "--");
                    ligne.put("heureSortie", "--");
                    ligne.put("estEnRetard", false);
                    ligne.put("heuresInsuffisantes", false);
                    ligne.put("heuresTravaillees", 0);
                    ligne.put("statut", "ABSENT");
                }
                rapport.add(ligne);
                current = current.plusDays(1);
            }
        }
        return ResponseEntity.ok(rapport);
    }

    @GetMapping("/employes/{id}/pointages")
    public ResponseEntity<List<PointageResponse>> getPointagesEmploye(@PathVariable Long id) {
        return ResponseEntity.ok(
            pointageService.getAllPointages().stream()
                .filter(p -> p.getUserId().equals(id))
                .sorted((a, b) -> b.getDate().compareTo(a.getDate()))
                .collect(Collectors.toList())
        );
    }

    @GetMapping("/employes/{id}/conges")
    public ResponseEntity<List<com.pointage.model.Conge>> getCongesEmploye(@PathVariable Long id) {
        return ResponseEntity.ok(
            congeRepository.findAll().stream()
                .filter(c -> c.getUser().getId().equals(id))
                .collect(Collectors.toList())
        );
    }

    @DeleteMapping("/employes/{id}")
    public ResponseEntity<?> supprimerEmploye(@PathVariable Long id) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        userRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/absents")
    public ResponseEntity<List<Map<String, Object>>> getAbsentsAujourdhui() {
        LocalDate today = LocalDate.now();
        List<User> employes = userRepository.findAll().stream()
                .filter(u -> u.getRole() == User.Role.ROLE_EMPLOYE)
                .collect(Collectors.toList());

        Set<Long> presentsIds = pointageRepository.findByDate(today).stream()
                .map(p -> p.getUser().getId())
                .collect(Collectors.toSet());

        List<Map<String, Object>> absents = employes.stream()
                .filter(u -> !presentsIds.contains(u.getId()))
                .map(u -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("id", u.getId());
                    m.put("nom", u.getNom());
                    m.put("email", u.getEmail());
                    return m;
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(absents);
    }
}
