package com.example.Govtetender.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Department
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer departmentid;
    private String department;
    @Column(columnDefinition = "TEXT")
    private String description;


    public Department()
    {
    }

    public Department(Integer departmentid, String department, String description, Category category1, List<Staffs> staffs1) {
        this.departmentid = departmentid;
        this.department = department;
        this.description = description;
        this.category1 = category1;
        this.staffs1 = staffs1;
    }

    public Integer getDepartmentid() {
        return departmentid;
    }

    public void setDepartmentid(Integer departmentid) {
        this.departmentid = departmentid;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Category getCategory1() {
        return category1;
    }

    public void setCategory1(Category category1) {
        this.category1 = category1;
    }

    public List<Staffs> getStaffs1() {
        return staffs1;
    }

    public void setStaffs1(List<Staffs> staffs1) {
        this.staffs1 = staffs1;
    }

    @ManyToOne
    @JoinColumn(name="categoryid")
    private Category category1;

    @OneToMany(mappedBy = "department2")
    @JsonIgnore
    private List<Staffs> staffs1;

}
