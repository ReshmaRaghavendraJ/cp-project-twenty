package com.example.Govtetender.Repository;

import com.example.Govtetender.Entity.Bidderregister;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface BidderregisterRepo extends JpaRepository<Bidderregister,Integer>
{
    Optional<Bidderregister> findByEmailid(String emailid);
}
