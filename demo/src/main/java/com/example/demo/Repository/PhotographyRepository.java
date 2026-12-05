package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Model.PhotographyEntity;

public interface PhotographyRepository
        extends JpaRepository<PhotographyEntity, Long> {

}