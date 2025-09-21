package com.example.Govtetender.Controller;

import com.example.Govtetender.Entity.Applytender;
import com.example.Govtetender.Repository.ApplytenderRepo;
import com.example.Govtetender.Repository.BidderregisterRepo;
import com.example.Govtetender.Repository.CreatetenderRepo;
import com.example.Govtetender.Repository.TenderregisterRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin("*")

public class ApplytenderController
{
    @Autowired
    ApplytenderRepo applytenderRepo;

    @Autowired
    BidderregisterRepo bidderregisterRepo;

    @Autowired
    CreatetenderRepo createtenderRepo;

    /* Apply for Tenders */
    @PostMapping("/applytender/{bidderid}/{tenderid}")
    public ResponseEntity<?> applytender(@PathVariable Integer bidderid, @PathVariable Integer tenderid, @RequestBody Applytender obj)
    {
        var bidderinfo=bidderregisterRepo.findById(bidderid).orElseThrow(()->new RuntimeException("Bidder id not found"));
        var tenderinfo=createtenderRepo.findById(tenderid).orElseThrow(()->new RuntimeException("Tenderid not found"));
        boolean alreadyexists= applytenderRepo.existsByBidderregister1BidderidAndCreatetender3Tenderid(bidderid,tenderid);
        if(alreadyexists)
        {
            return new ResponseEntity<>("You have already applied for this tender", HttpStatus.BAD_REQUEST);
        }
        obj.setApplydate(LocalDateTime.now());
        obj.setBidderregister1(bidderinfo);
        obj.setCreatetender3(tenderinfo);
        obj.setStatus("Tender Applied");
        applytenderRepo.save(obj);
        return new ResponseEntity<>("Tender Applied Successfully", HttpStatus.OK);
    }

    /* Display Details based on Tenderid */
    @GetMapping("/displayapplytenderdetails/{tenderid}")
    public ResponseEntity<?> displayapplytenderdetails(@PathVariable Integer tenderid)
    {
        var tenderinfo=createtenderRepo.findById(tenderid).orElseThrow(()->new RuntimeException("Tenderid not found"));
        List<Applytender> applytenderList=applytenderRepo.findByCreatetender3(tenderinfo);
        return new ResponseEntity<>(applytenderList,HttpStatus.OK);
    }

    /* Approve Tender */
    @PutMapping("/approvebidder/{bidderid}/{tenderid}")
    public ResponseEntity<?> approvebidder(@PathVariable Integer bidderid,
                                           @PathVariable Integer tenderid) {

        var bidderinfo = bidderregisterRepo.findById(bidderid)
                .orElseThrow(() -> new RuntimeException("Bidderid not found"));
        var tenderinfo = createtenderRepo.findById(tenderid)
                .orElseThrow(() -> new RuntimeException("Tenderid not found"));

        boolean alreadyexists=applytenderRepo.existsByBidderregister1AndCreatetender3AndStatus(bidderinfo,tenderinfo,"Bidder Approved");
        if(alreadyexists)
        {
            return new ResponseEntity<>("Already Bidder Approved...",HttpStatus.CONFLICT);
        }

        // ✅ Find Applytender rows for this bidder+tender
        List<Applytender> applytenderList =
                applytenderRepo.findByBidderregister1BidderidAndCreatetender3Tenderid(bidderid, tenderid);

        if (applytenderList.isEmpty()) {
            throw new RuntimeException("No applications found for this bidder and tender");
        }

        // ✅ Update each Applytender status
        for (Applytender apply : applytenderList) {
            apply.setStatus("Bidder Approved");
        }

        // ✅ Update tender status
        tenderinfo.setStatus("Inprogress");

        // ✅ Save changes
        createtenderRepo.save(tenderinfo);
        applytenderRepo.saveAll(applytenderList);

        return new ResponseEntity<>("Bidder Approved Successfully", HttpStatus.OK);
    }


    /* Display Details based on Bidderid */
    @GetMapping("/getapplytenderdetails/{bidderid}")
    public ResponseEntity<?> getapplytenderdetails(@PathVariable Integer bidderid)
    {
        var bidderinfo=bidderregisterRepo.findById(bidderid).orElseThrow(()->new RuntimeException("Bidderid not found"));
        List<Applytender> applytenderList=applytenderRepo.findByBidderregister1(bidderinfo);
        return new ResponseEntity<>(applytenderList,HttpStatus.OK);
    }

    @GetMapping("/display")
    public ResponseEntity<?> display()
    {
        var data=applytenderRepo.findAll();
        return new ResponseEntity<>(data,HttpStatus.OK);
    }
}
