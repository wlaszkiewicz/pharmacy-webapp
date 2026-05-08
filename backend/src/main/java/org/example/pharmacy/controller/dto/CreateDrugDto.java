package org.example.pharmacy.controller.dto;

import jakarta.validation.constraints.*;
import org.example.pharmacy.infrastructure.entity.Category;

import java.util.List;

public class CreateDrugDto {

    @NotBlank(message = "MA cannot be blank")
    @Pattern(regexp = "[A-Z]{2}\\d{6}", message = "MA number must be in format AA123456")
    private String ma;

    @DecimalMin(value = "0.01", message = "Price must be at least 0.01")
    @DecimalMax(value = "10000.00", message = "Price cannot exceed 10000")
    @Digits(integer = 5, fraction = 2, message = "Price must be a valid number with up to 2 decimal places")
    private double price;

    @NotBlank(message = "Brand name cannot be blank")
    @Size(max = 50, message = "Brand name cannot exceed 50 characters")
    private String brandName;

    @NotBlank(message = "Manufacturer cannot be blank")
    @Size(max = 50, message = "Manufacturer cannot exceed 50 characters")
    private String manufacturer;

    @NotBlank(message = "Active ingredient cannot be blank")
    @Size(max = 100, message = "Active ingredient cannot exceed 100 characters")
    private String activeIngredient;

    @NotBlank(message = "Drug form cannot be blank")
    @Size(max = 30, message = "Drug form cannot exceed 30 characters")
    private String drugForm;

    @NotBlank(message = "Route of administration cannot be blank")
    @Size(max = 30, message = "Route of administration cannot exceed 30 characters")
    private String routeOfAdministration;

    @NotBlank(message = "Prescription status cannot be blank")
    @Pattern(regexp = "OTC|Rx-only", message = "Prescription status must be either 'OTC' or 'Rx-only'")
    private String prescriptionStatus;

    @NotBlank(message = "Description cannot be blank")
    @Size(max = 255, message = "Description cannot exceed 255 characters")
    private String description;

    @NotNull(message = "Category cannot be null")
    private Category category;

    private List<@Size(max = 100) String> benefits;

    private List<@Size(max = 100) String> ingredients;

    @Size(max = 100)
    private String origin;

    @Size(max = 20)
    private String controlledSubstanceStatus;

    @Size(max = 100)
    private String contraindications = "There's no known contraindications";

    @Size(max = 100)
    private String sideEffects = "There's no known side effects";

    @NotBlank(message = "Dosage cannot be blank")
    @Size(max = 50)
    private String dosage;

    @NotBlank(message = "Expiration date cannot be blank")
    @Pattern(regexp = "\\d{4}-\\d{2}-\\d{2}", message = "Expiration date must follow the format yyyy-MM-dd")
    private String expirationDate;

    @Size(max = 100)
    private String storageConditions = "There's no specific storage conditions";

    @Min(value = 1, message = "Available copies must be at least 1")
    private int availableCopies;

    @NotBlank(message = "Image path cannot be blank")
    private String imagePath;

    @Size(max = 50)
    private String strength;

    @Size(max = 50)
    private String quantity;

    private boolean isNatural;

    private boolean isPremium;

    public CreateDrugDto(String ma, double price, String brandName, String manufacturer, String activeIngredient, String drugForm, String routeOfAdministration, String prescriptionStatus, String description, Category category, List<@Size(max = 100) String> benefits, List<@Size(max = 100) String> ingredients, String origin, String controlledSubstanceStatus, String contraindications, String sideEffects, String dosage, String expirationDate, String storageConditions, int availableCopies, String imagePath, String strength, String quantity, boolean isNatural, boolean isPremium) {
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

    public CreateDrugDto() {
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
