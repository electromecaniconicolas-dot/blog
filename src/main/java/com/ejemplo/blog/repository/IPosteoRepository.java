package com.ejemplo.blog.repository;

import com.ejemplo.blog.model.Posteo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IPosteoRepository extends JpaRepository<Posteo, Long> {
}
