package com.example.medical.model;

import jakarta.persistence.*;

@Entity
@Table(name = "orders") 
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "order_id")
    private Long id;

    private String customerName;
    private String address;
    private String phoneNumber;
    private String medicineName;
    private String availabilityDate;
    private int quantity;
    private boolean collected;

    // Default constructor
    public Order() {}

    // Parameterized constructor
    public Order(String customerName, String address, String phoneNumber, String medicineName,
                 String availabilityDate, int quantity, boolean collected) {
        this.customerName = customerName;
        this.address = address;
        this.phoneNumber = phoneNumber;
        this.medicineName = medicineName;
        this.availabilityDate = availabilityDate;
        this.quantity = quantity;
        this.collected = collected;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }

    public String getMedicineName() { return medicineName; }
    public void setMedicineName(String medicineName) { this.medicineName = medicineName; }

    public String getAvailabilityDate() { return availabilityDate; }
    public void setAvailabilityDate(String availabilityDate) { this.availabilityDate = availabilityDate; }

    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }

    public boolean isCollected() { return collected; }
    public void setCollected(boolean collected) { this.collected = collected; }
}
