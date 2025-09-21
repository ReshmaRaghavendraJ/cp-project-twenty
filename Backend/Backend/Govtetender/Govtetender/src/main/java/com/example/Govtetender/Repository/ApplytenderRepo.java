package com.example.Govtetender.Repository;

import com.example.Govtetender.Entity.Applytender;
import com.example.Govtetender.Entity.Bidderregister;
import com.example.Govtetender.Entity.Createtender;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ApplytenderRepo extends JpaRepository<Applytender,Integer>
{
    boolean existsByBidderregister1BidderidAndCreatetender3Tenderid(Integer bidderid, Integer tenderid);

    List<Applytender> findByCreatetender3(Createtender tenderinfo);

    List<Applytender> findByBidderregister1(Bidderregister bidderinfo);

    List<Applytender> findByBidderregister1BidderidAndCreatetender3Tenderid(Integer bidderid, Integer tenderid);

    boolean existsByBidderregister1AndCreatetender3AndStatus(Bidderregister bidderid, Createtender tenderid,String status);
}
