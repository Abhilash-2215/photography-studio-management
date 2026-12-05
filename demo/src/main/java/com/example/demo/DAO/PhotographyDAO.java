package com.example.demo.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.demo.Model.PhotographyEntity;
import com.example.demo.Repository.PhotographyRepository;

@Component
public class PhotographyDAO {

    public final PhotographyRepository repository;

    public PhotographyDAO(PhotographyRepository repository) {
        this.repository = repository;
    }

    public PhotographyEntity addPackage(PhotographyEntity packageData) {
        return repository.save(packageData);
    }

    public List<PhotographyEntity> getAllPackages() {
        return repository.findAll();
    }

    public Optional<PhotographyEntity> getPackageById(Long id) {
        return repository.findById(id);
    }

    public PhotographyEntity updatePackage(Long id, PhotographyEntity newData) {

        PhotographyEntity oldData = repository.findById(id).orElse(null);

        if (oldData != null) {
            oldData.setPackageName(newData.getPackageName());
            oldData.setEventType(newData.getEventType());
            oldData.setPhotographerName(newData.getPhotographerName());
            oldData.setDurationHours(newData.getDurationHours());
            oldData.setPackagePrice(newData.getPackagePrice());
            oldData.setEditedPhotosCount(newData.getEditedPhotosCount());
            oldData.setPackageDescription(newData.getPackageDescription());

            return repository.save(oldData);
        }

        return null;
    }

    public String deletePackage(Long id) {

        if (repository.existsById(id)) {
            repository.deleteById(id);
            return "Photography package deleted successfully";
        }

        return "Photography package not found";
    }
}