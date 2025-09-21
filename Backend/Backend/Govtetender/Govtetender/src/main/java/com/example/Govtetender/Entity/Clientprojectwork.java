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

public class Clientprojectwork
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer projectid;
    private String projectname;
    @Column(columnDefinition = "TEXT")
    private String description;
    private String status;

    public Clientprojectwork()
    {
    }

    public Clientprojectwork(Integer projectid, String projectname, String description, String status, Clientdetails clientdetails2, List<Clientfeedback> clientfeedback1) {
        this.projectid = projectid;
        this.projectname = projectname;
        this.description = description;
        this.status = status;
        this.clientdetails2 = clientdetails2;
        this.clientfeedback1 = clientfeedback1;
    }

    public Integer getProjectid() {
        return projectid;
    }

    public void setProjectid(Integer projectid) {
        this.projectid = projectid;
    }

    public String getProjectname() {
        return projectname;
    }

    public void setProjectname(String projectname) {
        this.projectname = projectname;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Clientdetails getClientdetails2() {
        return clientdetails2;
    }

    public void setClientdetails2(Clientdetails clientdetails2) {
        this.clientdetails2 = clientdetails2;
    }

    public List<Clientfeedback> getClientfeedback1() {
        return clientfeedback1;
    }

    public void setClientfeedback1(List<Clientfeedback> clientfeedback1) {
        this.clientfeedback1 = clientfeedback1;
    }

    @ManyToOne
    @JoinColumn(name="clientid")
    private Clientdetails clientdetails2;

    @OneToMany(mappedBy = "clientprojectwork2")
    @JsonIgnore
    private List<Clientfeedback> clientfeedback1;

}
