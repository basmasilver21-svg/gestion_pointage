package com.pointage.repository;

import com.pointage.model.Pointage;
import com.pointage.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface PointageRepository extends JpaRepository<Pointage, Long> {
    Optional<Pointage> findByUserAndDate(User user, LocalDate date);
    List<Pointage> findByUser(User user);
    List<Pointage> findByDate(LocalDate date);
    List<Pointage> findByUserAndDateBetween(User user, LocalDate start, LocalDate end);

    @Query("SELECT COUNT(p) FROM Pointage p WHERE p.date = :date")
    long countByDate(LocalDate date);

    @Query("SELECT COUNT(p) FROM Pointage p WHERE p.estEnRetard = true AND p.date = :date")
    long countRetardsByDate(LocalDate date);

    List<Pointage> findByDateBetween(LocalDate start, LocalDate end);
}
