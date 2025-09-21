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

public class Tenderregisteration
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer tendercompanyid;
    private String name;
    private String emailid;
    private String phoneno;
    private String address;
    private String password;

    public Tenderregisteration()
    {
        generatePasswd();
    }

    public void generatePasswd()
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

    public Tenderregisteration(Integer tendercompanyid, String name, String emailid, String phoneno, String address, String password, List<Createtender> createtender2, Staffs staffs2) {
        this.tendercompanyid = tendercompanyid;
        this.name = name;
        this.emailid = emailid;
        this.phoneno = phoneno;
        this.address = address;
        this.password = password;
        this.createtender2 = createtender2;
        this.staffs2 = staffs2;
    }

    public Integer getTendercompanyid() {
        return tendercompanyid;
    }

    public void setTendercompanyid(Integer tendercompanyid) {
        this.tendercompanyid = tendercompanyid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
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

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public List<Createtender> getCreatetender2() {
        return createtender2;
    }

    public void setCreatetender2(List<Createtender> createtender2) {
        this.createtender2 = createtender2;
    }

    public Staffs getStaffs2() {
        return staffs2;
    }

    public void setStaffs2(Staffs staffs2) {
        this.staffs2 = staffs2;
    }

    @OneToMany(mappedBy = "tenderregistration1")
    @JsonIgnore
    private List<Createtender> createtender2;

    @ManyToOne
    @JoinColumn(name="staffsid")
    private Staffs staffs2;

}
