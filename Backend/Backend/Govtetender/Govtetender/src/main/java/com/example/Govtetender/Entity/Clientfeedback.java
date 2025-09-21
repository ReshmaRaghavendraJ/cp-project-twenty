package com.example.Govtetender.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Clientfeedback
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer feedbackid;
    private String ratings;
    private String feedback;
    private LocalDateTime feedbackdate;

    public Clientfeedback() 
    {
    }

    public Clientfeedback(Integer feedbackid, String ratings, String feedback, LocalDateTime feedbackdate, Clientprojectwork clientprojectwork2, Clientdetails clientdetails3) {
        this.feedbackid = feedbackid;
        this.ratings = ratings;
        this.feedback = feedback;
        this.feedbackdate = feedbackdate;
        this.clientprojectwork2 = clientprojectwork2;
        this.clientdetails3 = clientdetails3;
    }

    public Integer getFeedbackid() {
        return feedbackid;
    }

    public void setFeedbackid(Integer feedbackid) {
        this.feedbackid = feedbackid;
    }

    public String getRatings() {
        return ratings;
    }

    public void setRatings(String ratings) {
        this.ratings = ratings;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }

    public LocalDateTime getFeedbackdate() {
        return feedbackdate;
    }

    public void setFeedbackdate(LocalDateTime feedbackdate) {
        this.feedbackdate = feedbackdate;
    }

    public Clientprojectwork getClientprojectwork2() {
        return clientprojectwork2;
    }

    public void setClientprojectwork2(Clientprojectwork clientprojectwork2) {
        this.clientprojectwork2 = clientprojectwork2;
    }

    public Clientdetails getClientdetails3() {
        return clientdetails3;
    }

    public void setClientdetails3(Clientdetails clientdetails3) {
        this.clientdetails3 = clientdetails3;
    }

    @ManyToOne
    @JoinColumn(name="projectid")
    private Clientprojectwork clientprojectwork2;

    @ManyToOne
    @JoinColumn(name="clientid")
    private Clientdetails clientdetails3;

}
