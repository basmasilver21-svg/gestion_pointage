package com.pointage.controller;

import com.pointage.dto.PointageRequest;
import com.pointage.dto.PointageResponse;
import com.pointage.service.PointageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pointage")
public class PointageController {

    private final PointageService pointageService;

    public PointageController(PointageService pointageService) {
        this.pointageService = pointageService;
    }

    @PostMapping
    public ResponseEntity<PointageResponse> pointer(@RequestBody PointageRequest request) {
        return ResponseEntity.ok(pointageService.pointer(request));
    }

    @GetMapping("/mes-pointages")
    public ResponseEntity<List<PointageResponse>> getMesPointages() {
        return ResponseEntity.ok(pointageService.getMesPointages());
    }

    @GetMapping("/aujourd-hui")
    public ResponseEntity<List<PointageResponse>> getPointagesDuJour() {
        return ResponseEntity.ok(pointageService.getPointagesDuJour());
    }
}
