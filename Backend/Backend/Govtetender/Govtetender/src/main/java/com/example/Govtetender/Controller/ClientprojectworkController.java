package com.example.Govtetender.Controller;

import com.example.Govtetender.Entity.Clientprojectwork;
import com.example.Govtetender.Repository.ClientdetailsRepo;
import com.example.Govtetender.Repository.ClientfeedbackRepo;
import com.example.Govtetender.Repository.ClientprojectworkRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class ClientprojectworkController
{
    @Autowired
    ClientprojectworkRepo clientprojectworkRepo;

    @Autowired
    ClientdetailsRepo clientdetailsRepo;

    /* Add Client Project Details */
    @PostMapping("/addclientprojectworks/{clientid}")
    public ResponseEntity<?> addclientprojectworks(@PathVariable Integer clientid, @RequestBody Clientprojectwork obj)
    {
        var clientinfo=clientdetailsRepo.findById(clientid).orElseThrow(()->new RuntimeException("Clientid not found"));
        obj.setClientdetails2(clientinfo);
        clientprojectworkRepo.save(obj);
        return new ResponseEntity<>("Client Project added Successfully", HttpStatus.OK);
    }

    /* Display Particular Client's Project Details */
    @GetMapping("/getclientprojectworks/{clientid}")
    public ResponseEntity<?> getclientprojectworks(@PathVariable Integer clientid) {
        var clientinfo = clientdetailsRepo.findById(clientid).orElseThrow(() -> new RuntimeException("Clientid not found"));
        List<Clientprojectwork> clientprojectworkList= clientprojectworkRepo.findByClientdetails2(clientinfo);
        return new ResponseEntity<>(clientprojectworkList,HttpStatus.OK);
    }

    /* display Particular Client's Project (Only Status - Completed) */
    @GetMapping("displayproject/{clientid}")
    public ResponseEntity<?> displayproject(@PathVariable Integer clientid)
    {
        var clientinfo = clientdetailsRepo.findById(clientid).orElseThrow(() -> new RuntimeException("Clientid not found"));
        List<Clientprojectwork> projectlist=clientprojectworkRepo.findByclientdetails2AndStatus(clientinfo,"Completed");
        return new ResponseEntity<>(projectlist,HttpStatus.OK);
    }
}
