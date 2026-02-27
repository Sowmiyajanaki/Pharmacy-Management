package com.example.medical.controller;

import com.example.medical.model.Medicine;
import com.example.medical.repository.MedicineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medicines")
@CrossOrigin(origins = "*")
public class MedicineController {

    @Autowired
    private MedicineRepository repository;

    @GetMapping
    public List<Medicine> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public Medicine add(@RequestBody Medicine medicine) {
        return repository.save(medicine);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repository.deleteById(id);
    }

    @PutMapping("/{id}")
    public Medicine update(@PathVariable Long id, @RequestBody Medicine updatedMedicine) {
        return repository.findById(id).map(medicine -> {
            medicine.setName(updatedMedicine.getName());
            medicine.setPrice(updatedMedicine.getPrice());
            medicine.setQuantity(updatedMedicine.getQuantity());
            medicine.setManufacturer(updatedMedicine.getManufacturer());
            medicine.setExpiryDate(updatedMedicine.getExpiryDate());
            return repository.save(medicine);
        }).orElseThrow(() -> new RuntimeException("Medicine not found with id: " + id));
    }
}