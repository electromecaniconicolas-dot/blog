package com.ejemplo.blog.controller;

import com.ejemplo.blog.model.Posteo;
import com.ejemplo.blog.service.PosteoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/posts")
public class PosteoController {

    @Autowired
    private PosteoService posteoService;

    @GetMapping
    public List<Posteo> listar() {
        return posteoService.obtenerTodos();
    }

    @PostMapping
    public Posteo crear(@RequestBody Posteo post) {
        return posteoService.guardar(post);
    }
}
