package com.ejemplo.blog.service;

import com.ejemplo.blog.model.Posteo;
import java.util.List;
import java.util.Optional;

public interface IPosteoService {

    List<Posteo> obtenerTodos();

    Optional<Posteo> obtenerPorId(Long id);

    void guardarPost(Posteo post);

    void eliminarPost(Long id);

    void editarPost(Long id, Posteo postActualizado);
}




