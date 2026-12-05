package com.example.demo.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.PhotographyEntity;
import com.example.demo.Service.PhotographyService;

@RestController
@RequestMapping("/api/photography-packages")
@CrossOrigin(origins = "*")
public class PhotographyController {

    public final PhotographyService service;

    public PhotographyController(PhotographyService service) {
        this.service = service;
    }

    @PostMapping
    public PhotographyEntity addPackage(
            @RequestBody PhotographyEntity data) {
        return service.addPackage(data);
    }

    @GetMapping
    public List<PhotographyEntity> getAllPackages() {
        return service.getAllPackages();
    }

    @GetMapping("/{id}")
    public Optional<PhotographyEntity> getPackageById(
            @PathVariable Long id) {
        return service.getPackageById(id);
    }

    @PutMapping("/{id}")
    public PhotographyEntity updatePackage(
            @PathVariable Long id,
            @RequestBody PhotographyEntity data) {
        return service.updatePackage(id, data);
    }

    @DeleteMapping("/{id}")
    public String deletePackage(@PathVariable Long id) {
        return service.deletePackage(id);
    }
}