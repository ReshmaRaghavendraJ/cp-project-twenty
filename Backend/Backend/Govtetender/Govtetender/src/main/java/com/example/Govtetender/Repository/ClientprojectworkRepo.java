package com.example.Govtetender.Repository;

import com.example.Govtetender.Entity.Clientdetails;
import com.example.Govtetender.Entity.Clientprojectwork;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ClientprojectworkRepo extends JpaRepository<Clientprojectwork,Integer>
{
    List<Clientprojectwork> findByClientdetails2(Clientdetails clientinfo);

    List<Clientprojectwork> findByclientdetails2AndStatus(Clientdetails clientid, String completed);
}
