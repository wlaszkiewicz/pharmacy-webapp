package org.example.pharmacy.infrastructure.entity;

import jakarta.persistence.*;

import java.util.List;

@Entity
@Table(name = "drugs", schema = "pharmacy")
public class DrugEntity {
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Id
    @Column(name = "id")
    private long id;

    @Basic
    @Column(name = "ma", unique = true) // Marketing Authorization Number (MA)
    private String ma;

    @Basic
    @Column(name = "price")
    private double price;

    @Basic
    @Column(name = "brandName")
    private String brandName;

    @Basic
    @Column(name = "manufacturer")
    private String manufacturer;

    @Basic
    @Column(name = "activeIngredient")
    private String activeIngredient;

    @Basic
    @Column(name = "drugForm")
    private String drugForm; // e.g. tablet, capsule, syrup, etc.

    @Basic
    @Column(name = "routeOfAdministration")
    private String routeOfAdministration; // e.g. oral, intravenous, etc.

    @Basic
    @Column(name = "prescriptionStatus")
    private String prescriptionStatus; // e.g. OTC, Rx-only

    @Basic
    @Column(name = "description")
    private String description; // e.g. "Used to treat bacterial infections"

    @Basic
    @Column(name = "category")
    private Category category;

    @Basic
    @Column(name = "benefits")
    private List<String> benefits; // e.g. "Immune support", "Energy boost", "Antioxidant protection"

    @Basic
    @Column(name = "ingredients")
    private List<String> ingredients; // e.g. "Vitamin C", "Zinc", "Echinacea

    @Basic
    @Column(name = "origin")
    private String origin; // e.g. "USA", "Germany", etc.

    @Basic
    @Column(name = "controlledSubstanceStatus")
    private String controlledSubstanceStatus; // e.g. C-II, C-III, etc.

    @Basic
    @Column(name = "contraindications")
    private String contraindications; // e.g. hypersensitivity, pregnancy, etc.

    @Basic
    @Column(name = "sideEffects")
    private String sideEffects; // e.g. dizziness, nausea, etc.

    @Basic
    @Column(name = "dosage")
    private String dosage; // e.g. 500 mg, 1 tablet, etc.

    @Basic
    @Column(name = "expirationDate")
    private String expirationDate; // e.g. 2023-12-31

    @Basic
    @Column(name = "storageConditions")
    private String storageConditions; // e.g. room temperature, refrigerated, etc.

    @Basic
    @Column(name = "availableCopies")
    private int availableCopies;

    @Basic
    @Column(name = "imagePath")
    private String imagePath;

    @Basic
    @Column(name = "strength")
    private String strength; // e.g. "500 mg", "250 mg"

    @Basic
    @Column(name = "quantity")
    private String quantity; //e.g., "30 tablets

    @Basic
    @Column(name = "isNatural")
    private boolean isNatural; // e.g. true for natural drugs, false for synthetic drugs

    @Basic
    @Column(name = "isPremium")
    private boolean isPremium; // e.g. true for premium drugs, false for regular drugs

    public DrugEntity() {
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
