package com.example.Govtetender.Controller;

import com.example.Govtetender.Entity.Admin;
import com.example.Govtetender.Entity.Bidderregister;
import com.example.Govtetender.Entity.Clientdetails;
import com.example.Govtetender.Repository.BidderregisterRepo;
import com.example.Govtetender.Repository.ClientdetailsRepo;
import jakarta.persistence.Id;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class ClientdetailsController
{
    @Autowired
    ClientdetailsRepo clientdetailsRepo;

    @Autowired
    BidderregisterRepo bidderregisterRepo;

    /* Add Client Details */
    @PostMapping("/addclientdetails/{bidderid}")
    public ResponseEntity<?> addclientdetails(@PathVariable Integer bidderid, @RequestBody Clientdetails obj)
    {
        var bidderinfo=bidderregisterRepo.findById(bidderid).orElseThrow(()->new RuntimeException("Bidderid not found"));
        obj.setBidderregister2(bidderinfo);
        clientdetailsRepo.save(obj);
        return new ResponseEntity<>("Client Details Added Successfully",HttpStatus.OK);
    }

    /* Display Particular Bidder's Clients Details */
    @GetMapping("/getclients/{bidderid}")
    public ResponseEntity<?> getclients(@PathVariable Integer bidderid)
    {
        var bidderinfo=bidderregisterRepo.findById(bidderid).orElseThrow(()->new RuntimeException("Bidderid not found"));
        List<Clientdetails> clientdetailsList=clientdetailsRepo.findByBidderregister2(bidderinfo);
        return new ResponseEntity<>(clientdetailsList, HttpStatus.OK);
    }

    /* Client Login check */
    @GetMapping("/clientlogincheck/{emailid}/{password}")
    public ResponseEntity<?> clientlogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        Optional<Clientdetails> clientdetailsOptional =clientdetailsRepo.findByEmailid(emailid);
        if(!clientdetailsOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid is incorrect", HttpStatus.NOT_FOUND);
        }
        var clientdetailsinfo=clientdetailsOptional.get();
        if(clientdetailsinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(clientdetailsinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.CONFLICT);
        }
    }

    /* Display Particular Client Details */
    @GetMapping("/displayclients/{clientid}")
    public ResponseEntity<?> displayclients(@PathVariable Integer clientid)
    {
        var clientinfo=clientdetailsRepo.findById(clientid).orElseThrow(()->new RuntimeException("Clientid not found"));
        return new ResponseEntity<>(clientinfo,HttpStatus.OK);
    }

    /* Update Clients Password */
    @PutMapping("/updatepwd1/{clientid}")
    public ResponseEntity<?>updatepwd1(@PathVariable Integer clientid,@RequestBody Clientdetails obj)
    {
        var clientinfo=clientdetailsRepo.findById(clientid).orElseThrow(()->new RuntimeException("Clientid not found"));
        clientinfo.setPassword(obj.getPassword());
        clientdetailsRepo.save(clientinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }
}
