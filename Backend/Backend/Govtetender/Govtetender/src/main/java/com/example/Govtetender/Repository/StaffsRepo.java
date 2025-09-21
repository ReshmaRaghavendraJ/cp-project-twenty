package com.example.Govtetender.Repository;

import com.example.Govtetender.Entity.Staffs;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StaffsRepo extends JpaRepository<Staffs,Integer>
{
    Optional<Staffs> findByEmailid(String emailid);
}
