package com.example.Govtetender.Controller;

import com.example.Govtetender.Entity.Admin;
import com.example.Govtetender.Entity.Staffs;
import com.example.Govtetender.Repository.DepartmentRepo;
import com.example.Govtetender.Repository.StaffsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class StaffsController
{
    @Autowired
    StaffsRepo staffsRepo;

    @Autowired
    DepartmentRepo departmentRepo;

    /* Add Staffs Details */
    @PostMapping("/addstaffs/{departmentid}")
    public ResponseEntity<?> addstaffs(@PathVariable Integer departmentid, @RequestBody Staffs obj)
    {
        var departmentinfo=departmentRepo.findById(departmentid).orElseThrow(()->new RuntimeException("Departmentid not found"));
         obj.setDepartment2(departmentinfo);
        staffsRepo.save(obj);
        return new ResponseEntity<>("Staff's details added Successfully", HttpStatus.OK);
    }

    /* Display All Staffs */
    @GetMapping("/displayallstaffs")
    public ResponseEntity<?> displayallstaffs()
    {
        List<Staffs> staffsList=staffsRepo.findAll();
        return new ResponseEntity<>(staffsList,HttpStatus.OK);
    }

    /* Display Particular Staffs Details */
    @GetMapping("/getstaffs/{staffsid}")
    public ResponseEntity<?> getstaffs(@PathVariable Integer staffsid)
    {
        var staffinfo=staffsRepo.findById(staffsid).orElseThrow(()->new RuntimeException("Staffsid not found"));
        return new ResponseEntity<>(staffinfo,HttpStatus.OK);
    }

    @PutMapping("/updatepassword/{staffsid}")
    public ResponseEntity<?> updatepassword(@PathVariable Integer staffsid,@RequestBody Staffs obj)
    {
        var staffsinfo=staffsRepo.findById(staffsid).orElseThrow(()->new RuntimeException("Staffid not found"));
        staffsinfo.setPassword(obj.getPassword());
        staffsRepo.save(staffsinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }

    /* Staff login check */
    @GetMapping("/staffslogincheck/{emailid}/{password}")
    public ResponseEntity<?> staffslogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        Optional<Staffs> staffOptional =staffsRepo.findByEmailid(emailid);
        if(!staffOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid is incorrect", HttpStatus.NOT_FOUND);
        }
        var staffinfo=staffOptional.get();
        if(staffinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(staffinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.CONFLICT);
        }
    }
}
