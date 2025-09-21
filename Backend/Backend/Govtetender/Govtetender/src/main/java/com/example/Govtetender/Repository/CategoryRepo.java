package com.example.Govtetender.Repository;

import com.example.Govtetender.Entity.Category;
import com.example.Govtetender.Entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepo extends JpaRepository<Category,Integer>
{
}
