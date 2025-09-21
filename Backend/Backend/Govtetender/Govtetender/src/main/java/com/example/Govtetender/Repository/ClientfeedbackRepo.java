package com.example.Govtetender.Repository;

import com.example.Govtetender.Entity.Clientdetails;
import com.example.Govtetender.Entity.Clientfeedback;
import com.example.Govtetender.Entity.Clientprojectwork;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ClientfeedbackRepo extends JpaRepository<Clientfeedback,Integer>
{
    boolean existsByClientprojectwork2AndClientdetails3(Clientprojectwork projectinfo, Clientdetails clientinfo);

    List<Clientfeedback> findByClientprojectwork2(Clientprojectwork projectinfo);
}
