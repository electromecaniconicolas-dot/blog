package com.ejemplo.blog.controller;

import com.ejemplo.blog.model.Comment;
import com.ejemplo.blog.service.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/comments")
public class CommentController {

    @Autowired
    private CommentService commentService;

    @PostMapping("/post/{postId}")
    public Comment crear(@PathVariable Long postId, @RequestBody Comment comment) {
        return commentService.guardar(postId, comment);
    }
}
