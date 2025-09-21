package com.example.Govtetender.Controller;

import com.example.Govtetender.Entity.Bidderregister;
import com.example.Govtetender.Repository.BidderregisterRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin("*")

public class BidderregisterController
{
    @Autowired
    BidderregisterRepo bidderregisterRepo;

    /* Bidder Register */
    @PostMapping("/bidderregister")
    public ResponseEntity<?> bidderregister(@RequestBody Bidderregister obj)
    {
        bidderregisterRepo.save(obj);
        return new ResponseEntity<>("Bidder Registered Successfully", HttpStatus.OK);
    }

    /* Bidder Login Check */
    @GetMapping("/bidderlogincheck/{emailid}/{password}")
    public ResponseEntity<?> bidderlogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        Optional<Bidderregister> bidderregisterOptional =bidderregisterRepo.findByEmailid(emailid);
        if(!bidderregisterOptional.isPresent())
        {
            return new ResponseEntity<>("emailid is incorrect",HttpStatus.NOT_FOUND);
        }
        var bidderinfo=bidderregisterOptional.get();
        if(bidderinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(bidderinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.CONFLICT);
        }
    }

    /* Display Particular Bidders Details */
    @GetMapping("/getbidders/{bidderid}")
    public ResponseEntity<?> getbidders(@PathVariable Integer bidderid)
    {
        var bidderinfo=bidderregisterRepo.findById(bidderid).orElseThrow(()->new RuntimeException("Bidderid not found"));
        return new ResponseEntity<>(bidderinfo,HttpStatus.OK);
    }

    /* Update Password - Bidders */
    @PutMapping("/updatepwd/{bidderid}")
    public ResponseEntity<?>updatepwd(@PathVariable Integer bidderid,@RequestBody Bidderregister obj)
    {
        var bidderinfo=bidderregisterRepo.findById(bidderid).orElseThrow(()->new RuntimeException("Bidderid not found"));
        bidderinfo.setPassword(obj.getPassword());
        bidderregisterRepo.save(bidderinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }


}
