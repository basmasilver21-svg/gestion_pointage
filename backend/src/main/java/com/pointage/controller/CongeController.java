package com.pointage.controller;

import com.pointage.dto.CongeRequest;
import com.pointage.model.Conge;
import com.pointage.service.CongeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/conges")
public class CongeController {

    private final CongeService congeService;

    public CongeController(CongeService congeService) {
        this.congeService = congeService;
    }

    @PostMapping
    public ResponseEntity<Conge> demanderConge(@RequestBody CongeRequest request) {
        return ResponseEntity.ok(congeService.demanderConge(request));
    }

    @GetMapping("/mes-conges")
    public ResponseEntity<List<Conge>> getMesConges() {
        return ResponseEntity.ok(congeService.getMesConges());
    }

    @GetMapping
    public ResponseEntity<List<Conge>> getAllConges() {
        return ResponseEntity.ok(congeService.getAllConges());
    }

    @PutMapping("/{id}/decision")
    public ResponseEntity<Conge> validerConge(@PathVariable Long id,
                                               @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(congeService.validerConge(id, body.get("decision")));
    }
}
