package com.example.Govtetender.Controller;

import com.example.Govtetender.Entity.Admin;
import com.example.Govtetender.Entity.Tenderregisteration;
import com.example.Govtetender.Repository.StaffsRepo;
import com.example.Govtetender.Repository.TenderregisterRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class TenderregisterationController
{
    @Autowired
    TenderregisterRepo tenderregisterRepo;

    @Autowired
    StaffsRepo staffsRepo;

    /* Add Tender Register Companies */
    @PostMapping("/tenderregistercompanies/{staffsid}")
    public ResponseEntity<?> tenderregistercompanies(@PathVariable Integer staffsid, @RequestBody Tenderregisteration obj)
    {
        var staffsinfo=staffsRepo.findById(staffsid).orElseThrow(()->new RuntimeException("Staffsid not found"));
        obj.setStaffs2(staffsinfo);
        tenderregisterRepo.save(obj);
        return new ResponseEntity<>("Tender Registered Successfully", HttpStatus.OK);
    }

    /* Display All Tender Registered Companies Details */
    @GetMapping("/displayalltenderregcompanies")
    public ResponseEntity<?> displayalltenderregcompanies()
    {
        List<Tenderregisteration> tenderregisterationList=tenderregisterRepo.findAll();
        return new ResponseEntity<>(tenderregisterationList,HttpStatus.OK);
    }

    /* Display Particular Staff added Tender Companies */
    @GetMapping("/gettendercompanies/{staffsid}")
    public ResponseEntity<?> gettendercompanies(@PathVariable Integer staffsid)
    {
        var staffinfo=staffsRepo.findById(staffsid).orElseThrow(()->new RuntimeException("Staffid not found"));
        List<Tenderregisteration> tenderregisterationList=tenderregisterRepo.findByStaffs2(staffinfo);
        return new ResponseEntity<>(tenderregisterationList,HttpStatus.OK);
    }

    /* Tender Register Company Login Check */
    @GetMapping("/tenderregistercompanylogincheck/{emailid}/{password}")
    public ResponseEntity<?> tenderregistercompanylogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        Optional<Tenderregisteration> tenderregisterOptional =tenderregisterRepo.findByEmailid(emailid);
        if(!tenderregisterOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid is incorrect", HttpStatus.NOT_FOUND);
        }
        var tenderregisterinfo=tenderregisterOptional.get();
        if(tenderregisterinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(tenderregisterinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.CONFLICT);
        }
    }

    /* Display Tender cmpy details based on Tendercmpyid */
    @GetMapping("/displaytendercmpydetails/{tendercompanyid}")
    public ResponseEntity<?> displaytendercmpydetails(@PathVariable Integer tendercompanyid)
    {
        var tendercmpyinfo=tenderregisterRepo.findById(tendercompanyid).orElseThrow(()->new RuntimeException("Tender Companyid not found"));
        return new ResponseEntity<>(tendercmpyinfo,HttpStatus.OK);
    }

    /* Update Password */
    @PutMapping("/Updatepswd/{tendercompanyid}")
    public ResponseEntity<?> Updatepswd(@PathVariable Integer tendercompanyid,@RequestBody Tenderregisteration obj)
    {
        var tendercmpyinfo=tenderregisterRepo.findById(tendercompanyid).orElseThrow(()->new RuntimeException("Tender Companyid not found"));
        tendercmpyinfo.setPassword(obj.getPassword());
        tenderregisterRepo.save(tendercmpyinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }

}
