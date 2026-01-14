package com.ejemplo.blog.service;

import com.ejemplo.blog.model.Comment;
import com.ejemplo.blog.model.Posteo;
import com.ejemplo.blog.repository.CommentRepository;
import com.ejemplo.blog.repository.IPosteoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;

    @Autowired
    private IPosteoRepository posteoRepository;

    public Comment guardar(Long postId, Comment comment) {
        Posteo post = posteoRepository.findById(postId).orElse(null);
        if (post != null) {
            comment.setPost(post);
            return commentRepository.save(comment);
        }
        return null;
    }
}
