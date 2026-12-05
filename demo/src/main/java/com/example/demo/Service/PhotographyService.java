package com.example.demo.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.PhotographyDAO;
import com.example.demo.Model.PhotographyEntity;

@Service
public class PhotographyService {

    public final PhotographyDAO dao;

    public PhotographyService(PhotographyDAO dao) {
        this.dao = dao;
    }

    public PhotographyEntity addPackage(PhotographyEntity data) {
        return dao.addPackage(data);
    }

    public List<PhotographyEntity> getAllPackages() {
        return dao.getAllPackages();
    }

    public Optional<PhotographyEntity> getPackageById(Long id) {
        return dao.getPackageById(id);
    }

    public PhotographyEntity updatePackage(Long id, PhotographyEntity data) {
        return dao.updatePackage(id, data);
    }

    public String deletePackage(Long id) {
        return dao.deletePackage(id);
    }
}