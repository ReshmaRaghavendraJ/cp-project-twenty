package com.example.Govtetender.Controller;

import com.example.Govtetender.Entity.Category;
import com.example.Govtetender.Repository.CategoryRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class CategoryController
{
    @Autowired
    CategoryRepo categoryRepo;

    /* Add Category */
    @PostMapping("/addcategory")
    public  ResponseEntity<?> addcategory(@RequestBody Category obj)
    {
        categoryRepo.save(obj);
        return new ResponseEntity<>("Category added Successfully", HttpStatus.OK);
    }

    /* Display all Category */
    @GetMapping("/displayallcategory")
    public ResponseEntity<?> displayallcategory()
    {
        List<Category> categoryList=categoryRepo.findAll();
        return new ResponseEntity<>(categoryList,HttpStatus.OK);
    }


}
