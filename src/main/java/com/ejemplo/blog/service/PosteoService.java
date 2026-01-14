package com.ejemplo.blog.service;

import com.ejemplo.blog.model.Posteo;
import com.ejemplo.blog.repository.IPosteoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PosteoService {

    @Autowired
    private IPosteoRepository posteoRepository;

    public List<Posteo> obtenerTodos() {
        return posteoRepository.findAll();
    }

    public Posteo guardar(Posteo post) {
        return posteoRepository.save(post);
    }
}
