package org.example.pharmacy.infrastructure.entity;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum PrescriptionStatus {
    OTC,
    RX_ONLY;


    @JsonCreator
    public static Category fromString(String value) {
        return Category.valueOf(value.toUpperCase());
    }

    @JsonValue
    public String toValue() {
        return name();
    }

}
