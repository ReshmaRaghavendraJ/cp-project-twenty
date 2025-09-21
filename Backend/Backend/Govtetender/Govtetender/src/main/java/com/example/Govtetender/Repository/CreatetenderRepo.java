package com.example.Govtetender.Repository;

import com.example.Govtetender.Entity.Createtender;
import com.example.Govtetender.Entity.Tenderregisteration;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface CreatetenderRepo extends JpaRepository<Createtender,Integer>
{
    List<Createtender> findByTenderregistration1(Tenderregisteration tendercompanyinfo);

    List<Createtender> findByBidstartdateLessThanEqualAndBidenddateGreaterThanEqual(
            LocalDateTime bidstartdate, LocalDateTime bidenddate);

}
