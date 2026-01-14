package com.ejemplo.blog.service;

import com.ejemplo.blog.model.Author;
import com.ejemplo.blog.repository.AuthorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuthorService {

    @Autowired
    private AuthorRepository authorRepository;

    public List<Author> listar() {
        return authorRepository.findAll();
    }

    public Author guardar(Author author) {
        return authorRepository.save(author);
    }
}
