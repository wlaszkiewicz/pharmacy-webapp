package org.example.pharmacy.exceptions;

import org.example.pharmacy.service.errors.DrugNotFoundError;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(DrugNotFoundError.class)
    public ResponseEntity<ErrorResponse> handleDrugNotFound(DrugNotFoundError ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ErrorResponse(ex.getMessage()));
    }


    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ErrorResponse> handleIllegalArgument(IllegalArgumentException ex) {
        if (ex.getMessage().contains("User with this email does not exist") ||
                ex.getMessage().contains("Unauthorized, incorrect password")){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new ErrorResponse("Incorrect email or password")); // dont tell the user which one is incorrect
        }
        return ResponseEntity.badRequest()
                .body(new ErrorResponse("Bad request: " + ex.getMessage()));
    }


    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGeneric(Exception ex) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ErrorResponse("Server went boom: " + ex.getMessage()));
    }

    public record ErrorResponse(String message) {
    }
}
