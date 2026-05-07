using System;
using System.Collections.Immutable;
using System.Text.Json;
using API.Entities;
using API.Helpers;
using CloudinaryDotNet.Actions;
using Microsoft.EntityFrameworkCore;

namespace API.Data.Repositories;

public class LikesRepository(AppDbContext _context) : ILikesRepository
{

  public void AddLike(MemberLike like)
  {
    _context.Likes.Add(like);
  }

  public void DeleteLike(MemberLike like)
  {
    _context.Likes.Remove(like);
  }

  public async Task<IReadOnlyList<string>> GetCurrentMembersLikeIds(string memberId)
  {
    return await _context.Likes
      .Where(x => x.SourceMemberId == memberId)
      .Select(x => x.TargetMemberId)
      .ToListAsync();

  }

  public async Task<MemberLike?> GetMemberLike(string sourceMemberId, string targetMemberId)
  {
    return await _context.Likes.FindAsync(sourceMemberId, targetMemberId);
  }

  public async Task<PaginatedResult<Member>> GetMemberLikes(LikeParams likeParams)
  {
    var query = _context.Likes.AsQueryable();
    IQueryable<Member> result;

    switch (likeParams.Predicate)
    {
      case "liked":
        result = query
          .Where(x => x.SourceMemberId == likeParams.MemberId)
          .Select(x => x.TargetMember);
        break;

      case "likedBy":
        result = query
          .Where(x => x.TargetMemberId == likeParams.MemberId)
          .Select(x => x.SourceMember);
        break;

      default: //mutual
        var likeIds = await GetCurrentMembersLikeIds(likeParams.MemberId);
        result = query
          .Where(x => x.TargetMemberId == likeParams.MemberId
            && likeIds.Contains(x.SourceMemberId)
          )
          .Select(x => x.SourceMember);
        break;
    }

    System.Console.WriteLine(JsonSerializer.Serialize(likeParams));

    return await PaginationHelper.CreateAsync(
      result,
      likeParams.PageNumber,
      likeParams.PageSize
    );
  }

}
