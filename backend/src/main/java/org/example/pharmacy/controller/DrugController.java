package org.example.pharmacy.controller;

import jakarta.validation.Valid;
import org.example.pharmacy.controller.dto.CreateDrugDto;
import org.example.pharmacy.controller.dto.CreateDrugResponseDto;
import org.example.pharmacy.controller.dto.GetDrugAdminDto;
import org.example.pharmacy.controller.dto.GetDrugPublicDto;
import org.example.pharmacy.infrastructure.entity.DrugEntity;
import org.example.pharmacy.service.DrugService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Pageable;


@Validated
@RestController
@RequestMapping("/api/drugs")
public class DrugController {

    private final DrugService drugService;

    @Autowired
    public DrugController(DrugService drugService) {
        this.drugService = drugService;
    }

    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @GetMapping
    public Page<GetDrugPublicDto> getAllDrugs(Pageable pageable) {
        return drugService.getAllPaged(pageable);
    }

    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @GetMapping("/{id}")
    public GetDrugPublicDto getDrugById(@PathVariable long id) {
        return drugService.getPublicById(id);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/admin/{id}")
    public GetDrugAdminDto getDrugAdminById(@PathVariable long id) {
        return drugService.getAdminById(id);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/admin")
    public Page<GetDrugAdminDto> getAllDrugsAdmin(Pageable pageable) {
        return drugService.getAllAdminPaged(pageable);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<CreateDrugResponseDto> create(@Valid @RequestBody CreateDrugDto drug) {
        var newDrug = drugService.create(drug);
        return new ResponseEntity<>(newDrug, HttpStatus.CREATED);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<DrugEntity> delete(@PathVariable long id) {
        drugService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<DrugEntity> update(@PathVariable long id, @Valid @RequestBody CreateDrugDto drug) {
        drugService.update(id, drug);
        return ResponseEntity.noContent().build();
    }


}
