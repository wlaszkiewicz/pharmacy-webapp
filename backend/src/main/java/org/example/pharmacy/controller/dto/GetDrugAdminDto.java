package org.example.pharmacy.controller.dto;

import jakarta.persistence.*;
import org.example.pharmacy.infrastructure.entity.Category;

import java.util.List;

public class GetDrugAdminDto {

    private long id;
    private String ma;
    private double price;
    private String brandName;
    private String manufacturer;
    private String activeIngredient;
    private String drugForm; // e.g. tablet, capsule, syrup, etc.
    private String routeOfAdministration; // e.g. oral, intravenous, etc.
    private String prescriptionStatus; // e.g. OTC, Rx-only
    private String description; // e.g. "Used to treat bacterial infections"
    private Category category;
    private List<String> benefits; // e.g. "Immune support", "Energy boost", "Antioxidant protection
    private List<String> ingredients; // e.g. "Vitamin C", "Zinc", "Echinacea
    private String origin; // e.g. "USA", "Germany", etc.
    private String controlledSubstanceStatus; // e.g. C-II, C-III, etc.
    private String contraindications; // e.g. hypersensitivity, pregnancy, etc.
    private String sideEffects; // e.g. dizziness, nausea, etc.
    private String dosage; // e.g. 500 mg, 1 tablet, etc.
    private String expirationDate; // e.g. 2023-12-31
    private String storageConditions; // e.g. room temperature, refrigerated, etc.
    private int availableCopies;
    private String imagePath;
    private String strength; // e.g. "500 mg", "250 mg"
    private String quantity; //e.g., "30 tablets
    private boolean isNatural; // e.g. true for natural drugs, false for synthetic drugs
    private boolean isPremium; // e.g. true for premium drugs, false for regular drugs


    public GetDrugAdminDto() {
    }

    public GetDrugAdminDto(long id, String ma, double price, String brandName, String manufacturer, String activeIngredient, String drugForm, String routeOfAdministration, String prescriptionStatus, String description, Category category, List<String> benefits, List<String> ingredients, String origin, String controlledSubstanceStatus, String contraindications, String sideEffects, String dosage, String expirationDate, String storageConditions, int availableCopies, String imagePath, String strength, String quantity, boolean isNatural, boolean isPremium) {
        this.id = id;
        this.ma = ma;
        this.price = price;
        this.brandName = brandName;
        this.manufacturer = manufacturer;
        this.activeIngredient = activeIngredient;
        this.drugForm = drugForm;
        this.routeOfAdministration = routeOfAdministration;
        this.prescriptionStatus = prescriptionStatus;
        this.description = description;
        this.category = category;
        this.benefits = benefits;
        this.ingredients = ingredients;
        this.origin = origin;
        this.controlledSubstanceStatus = controlledSubstanceStatus;
        this.contraindications = contraindications;
        this.sideEffects = sideEffects;
        this.dosage = dosage;
        this.expirationDate = expirationDate;
        this.storageConditions = storageConditions;
        this.availableCopies = availableCopies;
        this.imagePath = imagePath;
        this.strength = strength;
        this.quantity = quantity;
        this.isNatural = isNatural;
        this.isPremium = isPremium;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getMa() {
        return ma;
    }

    public void setMa(String ma) {
        this.ma = ma;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getBrandName() {
        return brandName;
    }

    public void setBrandName(String brandName) {
        this.brandName = brandName;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getActiveIngredient() {
        return activeIngredient;
    }

    public void setActiveIngredient(String activeIngredient) {
        this.activeIngredient = activeIngredient;
    }

    public String getDrugForm() {
        return drugForm;
    }

    public void setDrugForm(String drugForm) {
        this.drugForm = drugForm;
    }

    public String getRouteOfAdministration() {
        return routeOfAdministration;
    }

    public void setRouteOfAdministration(String routeOfAdministration) {
        this.routeOfAdministration = routeOfAdministration;
    }

    public String getPrescriptionStatus() {
        return prescriptionStatus;
    }

    public void setPrescriptionStatus(String prescriptionStatus) {
        this.prescriptionStatus = prescriptionStatus;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public List<String> getBenefits() {
        return benefits;
    }

    public void setBenefits(List<String> benefits) {
        this.benefits = benefits;
    }

    public List<String> getIngredients() {
        return ingredients;
    }

    public void setIngredients(List<String> ingredients) {
        this.ingredients = ingredients;
    }

    public String getOrigin() {
        return origin;
    }

    public void setOrigin(String origin) {
        this.origin = origin;
    }

    public String getControlledSubstanceStatus() {
        return controlledSubstanceStatus;
    }

    public void setControlledSubstanceStatus(String controlledSubstanceStatus) {
        this.controlledSubstanceStatus = controlledSubstanceStatus;
    }

    public String getContraindications() {
        return contraindications;
    }

    public void setContraindications(String contraindications) {
        this.contraindications = contraindications;
    }

    public String getSideEffects() {
        return sideEffects;
    }

    public void setSideEffects(String sideEffects) {
        this.sideEffects = sideEffects;
    }

    public String getDosage() {
        return dosage;
    }

    public void setDosage(String dosage) {
        this.dosage = dosage;
    }

    public String getExpirationDate() {
        return expirationDate;
    }

    public void setExpirationDate(String expirationDate) {
        this.expirationDate = expirationDate;
    }

    public String getStorageConditions() {
        return storageConditions;
    }

    public void setStorageConditions(String storageConditions) {
        this.storageConditions = storageConditions;
    }

    public int getAvailableCopies() {
        return availableCopies;
    }

    public void setAvailableCopies(int availableCopies) {
        this.availableCopies = availableCopies;
    }

    public String getImagePath() {
        return imagePath;
    }

    public void setImagePath(String imagePath) {
        this.imagePath = imagePath;
    }

    public String getStrength() {
        return strength;
    }

    public void setStrength(String strength) {
        this.strength = strength;
    }

    public String getQuantity() {
        return quantity;
    }

    public void setQuantity(String quantity) {
        this.quantity = quantity;
    }

    public boolean isNatural() {
        return isNatural;
    }

    public void setNatural(boolean natural) {
        isNatural = natural;
    }

    public boolean isPremium() {
        return isPremium;
    }

    public void setPremium(boolean premium) {
        isPremium = premium;
    }
}
