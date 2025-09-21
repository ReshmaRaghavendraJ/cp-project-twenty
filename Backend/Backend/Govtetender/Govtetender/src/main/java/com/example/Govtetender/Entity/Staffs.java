package com.example.Govtetender.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.security.SecureRandom;
import java.util.List;

@Entity
@Getter
@Setter

public class Staffs
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer staffsid;
    private String staffname;
    private String phoneno;
    private String address;
    private String emailid;
    private String password;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photo;

    public Staffs()
    {
        generatePassword();
    }

    public void generatePassword()
    {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        SecureRandom random = new SecureRandom();
        StringBuilder passwordBuilder = new StringBuilder(8);

        for (int i = 0; i < 8; i++) { // Generate an 8-character password
            int index = random.nextInt(chars.length());
            passwordBuilder.append(chars.charAt(index));
        }
        this.password = passwordBuilder.toString();
    }

    public Staffs(Integer staffsid, String staffname, String phoneno, String address, String emailid, String password, String photo, Department department2, List<Tenderregisteration> tenderregisteration3) {
        this.staffsid = staffsid;
        this.staffname = staffname;
        this.phoneno = phoneno;
        this.address = address;
        this.emailid = emailid;
        this.password = password;
        this.photo = photo;
        this.department2 = department2;
        this.tenderregisteration3 = tenderregisteration3;
    }

    public Integer getStaffsid() {
        return staffsid;
    }

    public void setStaffsid(Integer staffsid) {
        this.staffsid = staffsid;
    }

    public String getStaffname() {
        return staffname;
    }

    public void setStaffname(String staffname) {
        this.staffname = staffname;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPhoto() {
        return photo;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }

    public Department getDepartment2() {
        return department2;
    }

    public void setDepartment2(Department department2) {
        this.department2 = department2;
    }

    public List<Tenderregisteration> getTenderregisteration3() {
        return tenderregisteration3;
    }

    public void setTenderregisteration3(List<Tenderregisteration> tenderregisteration3) {
        this.tenderregisteration3 = tenderregisteration3;
    }

    @ManyToOne
    @JoinColumn(name="departmentid")
    private Department department2;

    @OneToMany(mappedBy = "staffs2")
    @JsonIgnore
    private List<Tenderregisteration> tenderregisteration3;


}
