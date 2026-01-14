package com.ejemplo.blog.controller;

import com.ejemplo.blog.model.Author;
import com.ejemplo.blog.service.AuthorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/authors")
public class AuthorController {

    @Autowired
    private AuthorService authorService;

    @GetMapping
    public List<Author> listar() {
        return authorService.listar();
    }

    @PostMapping
    public Author crear(@RequestBody Author author) {
        return authorService.guardar(author);
    }
}
