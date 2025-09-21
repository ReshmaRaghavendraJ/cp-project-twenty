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

public class Clientdetails
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer clientid;
    private String clientname;
    private String emailid;
    private String phoneno;
    private String address;
    private String password;
    private String dept;

    public Clientdetails()
    {
        generatepswd();
    }

    public  void generatepswd()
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

    public Clientdetails(Integer clientid, String clientname, String emailid, String phoneno, String address, String password, String dept, Bidderregister bidderregister2, List<Clientprojectwork> clientprojectwork1, List<Clientfeedback> clientfeedback2) {
        this.clientid = clientid;
        this.clientname = clientname;
        this.emailid = emailid;
        this.phoneno = phoneno;
        this.address = address;
        this.password = password;
        this.dept = dept;
        this.bidderregister2 = bidderregister2;
        this.clientprojectwork1 = clientprojectwork1;
        this.clientfeedback2 = clientfeedback2;
    }

    public Integer getClientid() {
        return clientid;
    }

    public void setClientid(Integer clientid) {
        this.clientid = clientid;
    }

    public String getClientname() {
        return clientname;
    }

    public void setClientname(String clientname) {
        this.clientname = clientname;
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

    public String getDept() {
        return dept;
    }

    public void setDept(String dept) {
        this.dept = dept;
    }

    public Bidderregister getBidderregister2() {
        return bidderregister2;
    }

    public void setBidderregister2(Bidderregister bidderregister2) {
        this.bidderregister2 = bidderregister2;
    }

    public List<Clientprojectwork> getClientprojectwork1() {
        return clientprojectwork1;
    }

    public void setClientprojectwork1(List<Clientprojectwork> clientprojectwork1) {
        this.clientprojectwork1 = clientprojectwork1;
    }

    public List<Clientfeedback> getClientfeedback2() {
        return clientfeedback2;
    }

    public void setClientfeedback2(List<Clientfeedback> clientfeedback2) {
        this.clientfeedback2 = clientfeedback2;
    }

    @ManyToOne
    @JoinColumn(name="bidderid")
    private Bidderregister bidderregister2;

    @OneToMany(mappedBy = "clientdetails2")
    @JsonIgnore
    private List<Clientprojectwork> clientprojectwork1;

    @OneToMany(mappedBy = "clientdetails3")
    @JsonIgnore
    private List<Clientfeedback> clientfeedback2;

}
