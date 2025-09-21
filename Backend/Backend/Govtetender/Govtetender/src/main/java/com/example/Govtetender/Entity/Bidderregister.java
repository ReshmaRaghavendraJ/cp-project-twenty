package com.example.Govtetender.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Bidderregister
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer bidderid;
    private String biddername;
    private String emailid;
    private String phoneno;
    private String address;
    private String password;


    public Bidderregister()
    {
    }

    public Bidderregister(Integer bidderid, String biddername, String emailid, String phoneno, String address, String password, List<Applytender> applytender2, List<Clientdetails> clientdetails1) {
        this.bidderid = bidderid;
        this.biddername = biddername;
        this.emailid = emailid;
        this.phoneno = phoneno;
        this.address = address;
        this.password = password;
        this.applytender2 = applytender2;
        this.clientdetails1 = clientdetails1;
    }

    public Integer getBidderid() {
        return bidderid;
    }

    public void setBidderid(Integer bidderid) {
        this.bidderid = bidderid;
    }

    public String getBiddername() {
        return biddername;
    }

    public void setBiddername(String biddername) {
        this.biddername = biddername;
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


    public List<Applytender> getApplytender2() {
        return applytender2;
    }

    public void setApplytender2(List<Applytender> applytender2) {
        this.applytender2 = applytender2;
    }

    public List<Clientdetails> getClientdetails1() {
        return clientdetails1;
    }

    public void setClientdetails1(List<Clientdetails> clientdetails1) {
        this.clientdetails1 = clientdetails1;
    }

    @OneToMany(mappedBy = "bidderregister1")
    @JsonIgnore
    private List<Applytender> applytender2;

    @OneToMany(mappedBy = "bidderregister2")
    @JsonIgnore
    private List<Clientdetails> clientdetails1;
}
