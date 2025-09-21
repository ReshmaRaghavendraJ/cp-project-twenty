package com.example.Govtetender.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Applytender
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer applytenderid;
    private LocalDateTime applydate;
    private String bidamount;
    private String status;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String doc;

    public Applytender()
    {
    }

    public Applytender(Integer applytenderid, LocalDateTime applydate, String bidamount, String status, String doc, Createtender createtender3, Bidderregister bidderregister1) {
        this.applytenderid = applytenderid;
        this.applydate = applydate;
        this.bidamount = bidamount;
        this.status = status;
        this.doc = doc;
        this.createtender3 = createtender3;
        this.bidderregister1 = bidderregister1;
    }

    public Integer getApplytenderid() {
        return applytenderid;
    }

    public void setApplytenderid(Integer applytenderid) {
        this.applytenderid = applytenderid;
    }

    public LocalDateTime getApplydate() {
        return applydate;
    }

    public void setApplydate(LocalDateTime applydate) {
        this.applydate = applydate;
    }

    public String getBidamount() {
        return bidamount;
    }

    public void setBidamount(String bidamount) {
        this.bidamount = bidamount;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getDoc() {
        return doc;
    }

    public void setDoc(String doc) {
        this.doc = doc;
    }

    public Createtender getCreatetender3() {
        return createtender3;
    }

    public void setCreatetender3(Createtender createtender3) {
        this.createtender3 = createtender3;
    }

    public Bidderregister getBidderregister1() {
        return bidderregister1;
    }

    public void setBidderregister1(Bidderregister bidderregister1) {
        this.bidderregister1 = bidderregister1;
    }

    @ManyToOne
    @JoinColumn(name="tenderid")
    private Createtender createtender3;

    @ManyToOne
    @JoinColumn(name="bidderid")
    private Bidderregister bidderregister1;
}
