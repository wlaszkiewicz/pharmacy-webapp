package org.example.pharmacy.controller.dto;

import org.example.pharmacy.infrastructure.entity.Category;

import java.util.List;

public class GetDrugPublicDto {
    private long id;
    private double price;
    private String brandName;
    private String manufacturer;
    private String activeIngredient;
    private String description;
    private Category category;
    private String origin;
    private String dosage;
    private boolean isAvailable;
    private String imagePath;
    private List<String> benefits;
    private List<String> ingredients;
    private String prescriptionStatus;
    private Integer availableCopies;
    private String strength; // e.g. "500 mg", "250 mg"
    private String quantity; // e.g. "30 tablets", "60 ml"
    private String drugForm; // e.g. "tablet", "syrup"
    private boolean isNatural; // true if the drug is natural, false if synthetic
    private boolean isPremium; // true if the drug is premium quality, false otherwise


    public GetDrugPublicDto() {
    }

    public GetDrugPublicDto(long id, double price, String brandName, String manufacturer, String activeIngredient, String description, Category category, String origin, String dosage, boolean isAvailable, String imagePath, List<String> benefits, List<String> ingredients, String prescriptionStatus, Integer availableCopies, String strength, String quantity, String drugForm, boolean isNatural, boolean isPremium) {
        this.id = id;
        this.price = price;
        this.brandName = brandName;
        this.manufacturer = manufacturer;
        this.activeIngredient = activeIngredient;
        this.description = description;
        this.category = category;
        this.origin = origin;
        this.dosage = dosage;
        this.isAvailable = isAvailable;
        this.imagePath = imagePath;
        this.benefits = benefits;
        this.ingredients = ingredients;
        this.prescriptionStatus = prescriptionStatus;
        this.availableCopies = availableCopies;
        this.strength = strength;
        this.quantity = quantity;
        this.drugForm = drugForm;
        this.isNatural = isNatural;
        this.isPremium = isPremium;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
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

    public String getOrigin() {
        return origin;
    }

    public void setOrigin(String origin) {
        this.origin = origin;
    }

    public String getDosage() {
        return dosage;
    }

    public void setDosage(String dosage) {
        this.dosage = dosage;
    }

    public boolean isAvailable() {
        return isAvailable;
    }

    public void setAvailable(boolean available) {
        isAvailable = available;
    }

    public String getImagePath() {
        return imagePath;
    }

    public void setImagePath(String imagePath) {
        this.imagePath = imagePath;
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

    public String getPrescriptionStatus() {
        return prescriptionStatus;
    }

    public void setPrescriptionStatus(String prescriptionStatus) {
        this.prescriptionStatus = prescriptionStatus;
    }

    public Integer getAvailableCopies() {
        return availableCopies;
    }

    public void setAvailableCopies(Integer availableCopies) {
        this.availableCopies = availableCopies;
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

    public String getDrugForm() {
        return drugForm;
    }

    public void setDrugForm(String drugForm) {
        this.drugForm = drugForm;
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


