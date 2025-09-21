package com.example.Govtetender.Repository;

import com.example.Govtetender.Entity.Bidderregister;
import com.example.Govtetender.Entity.Clientdetails;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ClientdetailsRepo extends JpaRepository<Clientdetails,Integer>
{
    List<Clientdetails> findByBidderregister2(Bidderregister bidderinfo);

    Optional<Clientdetails> findByEmailid(String emailid);
}
