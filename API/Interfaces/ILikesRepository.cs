using System;
using API.Entities;
using API.Helpers;

namespace API.Data.Repositories;

public interface ILikesRepository
{
  Task<MemberLike?> GetMemberLike(string sourceMemberId,string targetMemberId);
  Task<PaginatedResult<Member>> GetMemberLikes(LikeParams
   likeParams);
  Task<IReadOnlyList<string>> GetCurrentMembersLikeIds(string memberId);
  void DeleteLike(MemberLike like);
  void AddLike(MemberLike like);
}
