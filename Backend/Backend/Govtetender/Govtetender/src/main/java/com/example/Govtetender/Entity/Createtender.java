package com.example.Govtetender.Entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter

public class Createtender
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer tenderid;
    private String tendername;
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm", timezone = "Asia/Kolkata")
    private LocalDateTime bidstartdate;
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm", timezone = "Asia/Kolkata")
    private LocalDateTime bidenddate;
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm", timezone = "Asia/Kolkata")
    private LocalDateTime publishdate;
    @Column(columnDefinition = "TEXT")
    private String description;
    private String status;

    public Createtender()
    {
    }

    public Createtender(Integer tenderid, String tendername, LocalDateTime bidstartdate, LocalDateTime bidenddate, String description, LocalDateTime publishdate, String status, Tenderregisteration tenderregistration1, List<Applytender> applytender1) {
        this.tenderid = tenderid;
        this.tendername = tendername;
        this.bidstartdate = bidstartdate;
        this.bidenddate = bidenddate;
        this.description = description;
        this.publishdate = publishdate;
        this.status = status;
        this.tenderregistration1 = tenderregistration1;
        this.applytender1 = applytender1;
    }

    public Integer getTenderid() {
        return tenderid;
    }

    public void setTenderid(Integer tenderid) {
        this.tenderid = tenderid;
    }

    public String getTendername() {
        return tendername;
    }

    public void setTendername(String tendername) {
        this.tendername = tendername;
    }

    public LocalDateTime getBidstartdate() {
        return bidstartdate;
    }

    public void setBidstartdate(LocalDateTime bidstartdate) {
        this.bidstartdate = bidstartdate;
    }

    public LocalDateTime getBidenddate() {
        return bidenddate;
    }

    public void setBidenddate(LocalDateTime bidenddate) {
        this.bidenddate = bidenddate;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDateTime getPublishdate() {
        return publishdate;
    }

    public void setPublishdate(LocalDateTime publishdate) {
        this.publishdate = publishdate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Tenderregisteration getTenderregistration1() {
        return tenderregistration1;
    }

    public void setTenderregistration1(Tenderregisteration tenderregistration1) {
        this.tenderregistration1 = tenderregistration1;
    }

    public List<Applytender> getApplytender1() {
        return applytender1;
    }

    public void setApplytender1(List<Applytender> applytender1) {
        this.applytender1 = applytender1;
    }

    @ManyToOne
    @JoinColumn(name = "tendercompanyid")
    private Tenderregisteration tenderregistration1;

    @OneToMany(mappedBy = "createtender3")
    @JsonIgnore
    private List<Applytender> applytender1;

}
