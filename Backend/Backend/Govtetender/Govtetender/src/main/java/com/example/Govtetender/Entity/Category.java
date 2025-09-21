package com.example.Govtetender.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Category
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer categoryid;
    private String category;

    public Category()
    {
    }

    public Category(Integer categoryid, String category, List<Department> department1) {
        this.categoryid = categoryid;
        this.category = category;
        this.department1 = department1;
    }

    public Integer getCategoryid() {
        return categoryid;
    }

    public void setCategoryid(Integer categoryid) {
        this.categoryid = categoryid;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public List<Department> getDepartment1() {
        return department1;
    }

    public void setDepartment1(List<Department> department1) {
        this.department1 = department1;
    }

    @OneToMany(mappedBy = "category1")
    @JsonIgnore
    private List<Department> department1;
}
