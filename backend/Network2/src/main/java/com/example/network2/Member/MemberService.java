package com.example.network2.Member;

import com.example.network2.Member.Member;
import com.example.network2.Repository.MemberRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MemberService {
    private final MemberRepository memberRepository;

    public MemberService(MemberRepository memberRepository) {
        this.memberRepository = memberRepository;
    }

    public Member saveMember(MemberDTO dto) {
        Member member = new Member(
                dto.getFirstName(),
                dto.getLastName(),
                dto.getEmail(),
                dto.getMembershipDate()
        );
        return memberRepository.save(member);
    }

    public List<Member> getAllMembers() {
        return memberRepository.findAll();
    }
}