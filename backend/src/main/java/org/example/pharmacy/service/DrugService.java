package org.example.pharmacy.service;

import org.example.pharmacy.controller.dto.CreateDrugDto;
import org.example.pharmacy.controller.dto.CreateDrugResponseDto;
import org.example.pharmacy.controller.dto.GetDrugAdminDto;
import org.example.pharmacy.controller.dto.GetDrugPublicDto;
import org.example.pharmacy.infrastructure.entity.DrugEntity;
import org.example.pharmacy.infrastructure.repository.IDrugRepository;
import org.example.pharmacy.service.errors.DrugNotFoundError;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class DrugService {

    private final IDrugRepository drugRepository;

    @Autowired
    public DrugService(IDrugRepository drugRepository) {
        this.drugRepository = drugRepository;
    }

    public Page<GetDrugPublicDto> getAllPaged(Pageable pageable) {
        return drugRepository.findAll(pageable).map(this::toPublicDto);
    }

    public Page<GetDrugAdminDto> getAllAdminPaged(Pageable pageable) {
        return drugRepository.findAll(pageable).map(this::toAdminDto);
    }

    public GetDrugPublicDto getPublicById(long id) {
        DrugEntity drugEntity = drugRepository.findById(id)
                .orElseThrow(() -> new DrugNotFoundError(id));
        return toPublicDto(drugEntity);
    }
    public GetDrugAdminDto getAdminById(long id) {
        DrugEntity drugEntity = drugRepository.findById(id)
                .orElseThrow(() -> new DrugNotFoundError(id));
        return toAdminDto(drugEntity);
    }
    public CreateDrugResponseDto create(CreateDrugDto drug) {
        double roundedPrice = Math.round(drug.getPrice() * 100.0) / 100.0;
        DrugEntity drugEntity = getDrugEntity(drug, roundedPrice);
        DrugEntity newDrug = drugRepository.save(drugEntity);

        return new CreateDrugResponseDto(
                newDrug.getId(),
                newDrug.getMa(),
                newDrug.getPrice(),
                newDrug.getBrandName(),
                newDrug.getManufacturer(),
                newDrug.getActiveIngredient(),
                newDrug.getDrugForm(),
                newDrug.getRouteOfAdministration(),
                newDrug.getPrescriptionStatus(),
                newDrug.getDescription(),
                newDrug.getCategory(),
                newDrug.getOrigin(),
                newDrug.getControlledSubstanceStatus(),
                newDrug.getContraindications(),
                newDrug.getSideEffects(),
                newDrug.getDosage(),
                newDrug.getExpirationDate(),
                newDrug.getStorageConditions(),
                newDrug.getAvailableCopies(),
                newDrug.getImagePath(),
                newDrug.getBenefits(),
                newDrug.getIngredients(),
                newDrug.getStrength(),
                newDrug.getQuantity(),
                newDrug.isNatural(),
                newDrug.isPremium()
        );
    }

    private static DrugEntity getDrugEntity(CreateDrugDto drug, double roundedPrice) {
        DrugEntity drugEntity = new DrugEntity();
        drugEntity.setMa(drug.getMa());
        drugEntity.setPrice(roundedPrice);
        drugEntity.setBrandName(drug.getBrandName());
        drugEntity.setManufacturer(drug.getManufacturer());
        drugEntity.setActiveIngredient(drug.getActiveIngredient());
        drugEntity.setDrugForm(drug.getDrugForm());
        drugEntity.setRouteOfAdministration(drug.getRouteOfAdministration());
        drugEntity.setPrescriptionStatus(drug.getPrescriptionStatus());
        drugEntity.setContraindications(drug.getContraindications());
        drugEntity.setSideEffects(drug.getSideEffects());
        drugEntity.setDosage(drug.getDosage());
        drugEntity.setExpirationDate(drug.getExpirationDate());
        drugEntity.setStorageConditions(drug.getStorageConditions());
        drugEntity.setAvailableCopies(drug.getAvailableCopies());
        drugEntity.setCategory(drug.getCategory());
        drugEntity.setDescription(drug.getDescription());
        drugEntity.setOrigin(drug.getOrigin());
        drugEntity.setControlledSubstanceStatus(drug.getControlledSubstanceStatus());
        drugEntity.setImagePath(drug.getImagePath());
        drugEntity.setBenefits(drug.getBenefits());
        drugEntity.setIngredients(drug.getIngredients());
        drugEntity.setStrength(drug.getStrength());
        drugEntity.setQuantity(drug.getQuantity());
        drugEntity.setNatural(drug.isNatural());
        drugEntity.setPremium(drug.isPremium());
        return drugEntity;
    }


    private GetDrugPublicDto toPublicDto(DrugEntity drug) {
        return new GetDrugPublicDto(
                drug.getId(),
                drug.getPrice(),
                drug.getBrandName(),
                drug.getManufacturer(),
                drug.getActiveIngredient(),
                drug.getDescription(),
                drug.getCategory(),
                drug.getOrigin(),
                drug.getDosage(),
                drug.getAvailableCopies() > 0,
                drug.getImagePath(),
                drug.getBenefits(),
                drug.getIngredients(),
                drug.getPrescriptionStatus(),
                drug.getAvailableCopies(),
                drug.getStrength(),
                drug.getQuantity(),
                drug.getDrugForm(),
                drug.isNatural(),
                drug.isPremium()
        );
    }

    private GetDrugAdminDto toAdminDto(DrugEntity drug) {
        return new GetDrugAdminDto(
                drug.getId(),
                drug.getMa(),
                drug.getPrice(),
                drug.getBrandName(),
                drug.getManufacturer(),
                drug.getActiveIngredient(),
                drug.getDrugForm(),
                drug.getRouteOfAdministration(),
                drug.getPrescriptionStatus(),
                drug.getDescription(),
                drug.getCategory(),
                drug.getBenefits(),
                drug.getIngredients(),
                drug.getOrigin(),
                drug.getControlledSubstanceStatus(),
                drug.getContraindications(),
                drug.getSideEffects(),
                drug.getDosage(),
                drug.getExpirationDate(),
                drug.getStorageConditions(),
                drug.getAvailableCopies(),
                drug.getImagePath(),
                drug.getStrength(),
                drug.getQuantity(),
                drug.isNatural(),
                drug.isPremium()
        );
    }

    public void delete(long id) {
        if (!drugRepository.existsById(id)) {
            throw new DrugNotFoundError(id);
        }
        drugRepository.deleteById(id);
    }

    public void update(long id, CreateDrugDto drug) {
        if (!drugRepository.existsById(id)) {
            throw new DrugNotFoundError(id);
        }
        double roundedPrice = Math.round(drug.getPrice() * 100.0) / 100.0;
        DrugEntity drugEntity = getDrugEntity(drug, roundedPrice);
        drugEntity.setId(id);
        drugRepository.save(drugEntity);
    }
}
