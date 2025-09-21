package com.example.Govtetender.Controller;

import com.example.Govtetender.Entity.Department;
import com.example.Govtetender.Repository.CategoryRepo;
import com.example.Govtetender.Repository.DepartmentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class DepartmentController
{
    @Autowired
    DepartmentRepo departmentRepo;

    @Autowired
    CategoryRepo categoryRepo;

    /* Add Department */
    @PostMapping("/adddepartment/{categoryid}")
    public ResponseEntity<?> adddepartment(@PathVariable Integer categoryid, @RequestBody Department obj)
    {
        var categoryinfo=categoryRepo.findById(categoryid).orElseThrow(()->new RuntimeException("Categoryid not found"));
        obj.setCategory1(categoryinfo);
        departmentRepo.save(obj);
        return new ResponseEntity<>("Department added Successfully", HttpStatus.OK);
    }

    /* Display All Departments */
    @GetMapping("/displayalldepartments")
    public ResponseEntity<?> displayalldepartments()
    {
        List<Department> departmentList=departmentRepo.findAll();
        return new ResponseEntity<>(departmentList,HttpStatus.OK);
    }

}
