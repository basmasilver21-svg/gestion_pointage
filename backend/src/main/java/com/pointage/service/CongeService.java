package com.pointage.service;

import com.pointage.dto.CongeRequest;
import com.pointage.model.Conge;
import com.pointage.model.User;
import com.pointage.repository.CongeRepository;
import com.pointage.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CongeService {

    private final CongeRepository congeRepository;
    private final UserRepository userRepository;

    public CongeService(CongeRepository congeRepository, UserRepository userRepository) {
        this.congeRepository = congeRepository;
        this.userRepository = userRepository;
    }

    public Conge demanderConge(CongeRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow();
        return congeRepository.save(Conge.builder()
                .user(user).dateDebut(request.getDateDebut()).dateFin(request.getDateFin())
                .type(request.getType()).motif(request.getMotif())
                .statut(Conge.StatutConge.EN_ATTENTE).build());
    }

    public List<Conge> getMesConges() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow();
        return congeRepository.findByUser(user);
    }

    public List<Conge> getAllConges() { return congeRepository.findAll(); }

    public Conge validerConge(Long id, String decision) {
        Conge conge = congeRepository.findById(id).orElseThrow(() -> new RuntimeException("Congé non trouvé"));
        conge.setStatut("VALIDE".equals(decision) ? Conge.StatutConge.VALIDE : Conge.StatutConge.REFUSE);
        return congeRepository.save(conge);
    }
}
