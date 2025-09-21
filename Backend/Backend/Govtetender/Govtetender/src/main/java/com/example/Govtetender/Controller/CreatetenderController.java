package com.example.Govtetender.Controller;

import com.example.Govtetender.Entity.Createtender;
import com.example.Govtetender.Repository.CreatetenderRepo;
import com.example.Govtetender.Repository.TenderregisterRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin("*")

public class CreatetenderController
{
    @Autowired
    CreatetenderRepo createtenderRepo;

    @Autowired
    TenderregisterRepo tenderregisterRepo;

    /* Add Tenders/ Create Tender */
    @PostMapping("/addtenders/{tendercompanyid}")
    public ResponseEntity<?> addtenders(@PathVariable Integer tendercompanyid, @RequestBody Createtender obj)
    {
        var tendercompanyinfo=tenderregisterRepo.findById(tendercompanyid).orElseThrow(()->new RuntimeException("Tender companyid not found"));
        obj.setStatus("Tender Created");
        obj.setTenderregistration1(tendercompanyinfo);
        createtenderRepo.save(obj);
        return new ResponseEntity<>("Tender Created Successfully", HttpStatus.OK);
    }

    /* Display all Tenders */
    @GetMapping("/displayalltenders")
    public ResponseEntity<?> displayalltenders()
    {
        List<Createtender> createtenderList=createtenderRepo.findAll();
        return new ResponseEntity<>(createtenderList,HttpStatus.OK);
    }

    /* Display Particular Tenders Based on Tender Registered Company */
    @GetMapping("/gettenders/{tendercompanyid}")
    public ResponseEntity<?> gettenders(@PathVariable Integer tendercompanyid)
    {
        var tendercompanyinfo=tenderregisterRepo.findById(tendercompanyid).orElseThrow(()->new RuntimeException("Tender Company id not found"));
        List<Createtender> createtenderList=createtenderRepo.findByTenderregistration1(tendercompanyinfo);
        return new ResponseEntity<>(createtenderList,HttpStatus.OK);
    }

    /* Display Tender within bidstartdate and bidenddate */
    @GetMapping("/displaytenders/{datetime}")
    public ResponseEntity<?> displayTendersAt(
            @PathVariable @DateTimeFormat(pattern = "yyyy-MM-dd'T'HH:mm") LocalDateTime datetime) {

        List<Createtender> tenderList = createtenderRepo
                .findByBidstartdateLessThanEqualAndBidenddateGreaterThanEqual(datetime, datetime);

        if (tenderList.isEmpty()) {
            return new ResponseEntity<>("No Tenders Found...", HttpStatus.NOT_FOUND);
        } else {
            return new ResponseEntity<>(tenderList, HttpStatus.OK);
        }
    }


}
