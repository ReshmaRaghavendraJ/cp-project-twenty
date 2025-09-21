package com.example.Govtetender.Controller;

import com.example.Govtetender.Entity.Clientfeedback;
import com.example.Govtetender.Repository.ClientdetailsRepo;
import com.example.Govtetender.Repository.ClientfeedbackRepo;
import com.example.Govtetender.Repository.ClientprojectworkRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin("*")

public class ClientfeedbackController
{
    @Autowired
    ClientfeedbackRepo clientfeedbackRepo;

    @Autowired
    ClientprojectworkRepo clientprojectworkRepo;

    @Autowired
    ClientdetailsRepo clientdetailsRepo;

    /* Post Feedback */
    @PostMapping("/postfeedback/{projectid}/{clientid}")
    public ResponseEntity<?> postfeedback(@PathVariable Integer projectid, @PathVariable Integer clientid, @RequestBody Clientfeedback obj)
    {
        var projectinfo=clientprojectworkRepo.findById(projectid).orElseThrow(()->new RuntimeException("Projectid not found"));
        var clientinfo=clientdetailsRepo.findById(clientid).orElseThrow(()->new RuntimeException("Clientid not found"));
        boolean alreadyexists=clientfeedbackRepo.existsByClientprojectwork2AndClientdetails3(projectinfo,clientinfo);
        if(alreadyexists)
        {
            return new ResponseEntity<>("Feedback Already Posted",HttpStatus.CONFLICT);
        }
        obj.setFeedbackdate(LocalDateTime.now());
        obj.setClientprojectwork2(projectinfo);
        obj.setClientdetails3(clientinfo);
        clientfeedbackRepo.save(obj);
        return new ResponseEntity<>("Feedback Posted Successfully", HttpStatus.OK);
    }

    /* Display Feedback for a particular Project */
    @GetMapping("/getfeedback/{projectid}")
    public ResponseEntity<?> getfeedback(@PathVariable Integer projectid)
    {
        var projectinfo=clientprojectworkRepo.findById(projectid).orElseThrow(()->new RuntimeException("Projectid not found"));
        List<Clientfeedback> clientfeedbackList=clientfeedbackRepo.findByClientprojectwork2(projectinfo);
        return new ResponseEntity<>(clientfeedbackList,HttpStatus.OK);
    }
}
