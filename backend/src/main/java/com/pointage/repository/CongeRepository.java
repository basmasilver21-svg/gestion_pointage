package com.pointage.repository;

import com.pointage.model.Conge;
import com.pointage.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CongeRepository extends JpaRepository<Conge, Long> {
    List<Conge> findByUser(User user);
    List<Conge> findByStatut(Conge.StatutConge statut);
}
