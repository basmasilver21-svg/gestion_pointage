package com.pointage.service;

import com.pointage.dto.DashboardStats;
import com.pointage.model.Pointage;
import com.pointage.repository.PointageRepository;
import com.pointage.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final PointageRepository pointageRepository;
    private final UserRepository userRepository;

    public DashboardService(PointageRepository pointageRepository, UserRepository userRepository) {
        this.pointageRepository = pointageRepository;
        this.userRepository = userRepository;
    }

    public DashboardStats getStats() {
        LocalDate today = LocalDate.now();
        long totalEmployes = Math.max(0, userRepository.count() - 1);
        long presentsAujourdhui = pointageRepository.countByDate(today);
        long retardsAujourdhui = pointageRepository.countRetardsByDate(today);
        long absentsAujourdhui = Math.max(0, totalEmployes - presentsAujourdhui);
        double tauxPresence = totalEmployes > 0 ? (presentsAujourdhui * 100.0 / totalEmployes) : 0;

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd/MM");
        List<Map<String, Object>> presenceParJour = new ArrayList<>();
        List<Map<String, Object>> retardsParJour = new ArrayList<>();

        for (int i = 6; i >= 0; i--) {
            LocalDate date = today.minusDays(i);
            Map<String, Object> dp = new HashMap<>();
            dp.put("date", date.format(fmt));
            dp.put("count", pointageRepository.countByDate(date));
            presenceParJour.add(dp);

            Map<String, Object> dr = new HashMap<>();
            dr.put("date", date.format(fmt));
            dr.put("count", pointageRepository.countRetardsByDate(date));
            retardsParJour.add(dr);
        }

        List<Pointage> weekPointages = pointageRepository.findByDateBetween(today.minusDays(6), today);
        Map<String, Double> heuresParEmploye = new HashMap<>();
        for (Pointage p : weekPointages) {
            if (p.getHeureEntree() != null && p.getHeureSortie() != null) {
                double h = ChronoUnit.MINUTES.between(p.getHeureEntree(), p.getHeureSortie()) / 60.0;
                heuresParEmploye.merge(p.getUser().getNom(), h, Double::sum);
            }
        }

        List<Map<String, Object>> topEmployes = heuresParEmploye.entrySet().stream()
                .sorted(Map.Entry.<String, Double>comparingByValue().reversed())
                .limit(5)
                .map(e -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("nom", e.getKey());
                    m.put("heures", Math.round(e.getValue() * 10.0) / 10.0);
                    return m;
                })
                .collect(Collectors.toList());

        return DashboardStats.builder()
                .totalEmployes(totalEmployes).presentsAujourdhui(presentsAujourdhui)
                .retardsAujourdhui(retardsAujourdhui).absentsAujourdhui(absentsAujourdhui)
                .tauxPresence(Math.round(tauxPresence * 10.0) / 10.0)
                .presenceParJour(presenceParJour).retardsParJour(retardsParJour)
                .topEmployes(topEmployes).build();
    }
}
