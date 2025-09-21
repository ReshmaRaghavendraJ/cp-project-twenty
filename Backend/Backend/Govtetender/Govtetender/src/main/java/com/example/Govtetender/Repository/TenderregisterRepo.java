package com.example.Govtetender.Repository;

import com.example.Govtetender.Entity.Staffs;
import com.example.Govtetender.Entity.Tenderregisteration;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TenderregisterRepo extends JpaRepository<Tenderregisteration,Integer>
{
    List<Tenderregisteration> findByStaffs2(Staffs staffinfo);

    Optional<Tenderregisteration> findByEmailid(String emailid);
}
