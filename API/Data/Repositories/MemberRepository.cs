using System;
using API.Entities;
using API.Helpers;
using API.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace API.Data.Repositories;

public class MemberRepository(AppDbContext context) : IMemberRepository
{

  public async Task<PaginatedResult<Member>> GetMembersAsync(MemberParams memberParams)
  {
    var query = context.Members.AsQueryable();

    query = query.Include(x => x.Photos.Where(x => x.IsApproved));

    query = query.Where(x => x.Id != memberParams.CurrentMemberId);

    if (memberParams.Gender != null)
    {
      query = query.Where(x => x.Gender == memberParams.Gender);
    }

    if (memberParams.City != null)
    {
      query = query.Where(x => x.City.ToLower().Contains(memberParams.City.ToLower()));
    }

    if (memberParams.Country != null)
    {
      query = query.Where(x => x.Country.ToLower().Contains(memberParams.Country.ToLower()));
    }

    if (memberParams.DisplayName != null)
    {
      query = query.Where(
        x => x.DisplayName.ToLower().Contains(memberParams.DisplayName.ToLower())
      );
    }

    var minDob = DateOnly.FromDateTime(DateTime.Today.AddYears(-memberParams.MaxAge - 1));
    var maxDob = DateOnly.FromDateTime(DateTime.Today.AddYears(-memberParams.MinAge));

    query = query.Where(
      x => x.DateOfBirth >= minDob && x.DateOfBirth <= maxDob
    );

    var ascFilter = memberParams.OrderDirection!.Trim().ToUpper() == "ASC" ? true : false;

    query = memberParams.OrderBy switch
    {
      "created" => ascFilter ? query.OrderBy(x => x.Created) : query.OrderByDescending(x => x.Created),
      "displayName" => ascFilter ? query.OrderBy(x => x.DisplayName) : query.OrderByDescending(x => x.DisplayName),
      "city" => ascFilter ? query.OrderBy(x => x.City) : query.OrderByDescending(x => x.City),
      "country" => ascFilter ? query.OrderBy(x => x.Country) : query.OrderByDescending(x => x.Country),
      "age" => ascFilter ? query.OrderBy(x => x.DateOfBirth) : query.OrderByDescending(x => x.DateOfBirth),
      _ => ascFilter ? query.OrderBy(x => x.LastActive) : query.OrderByDescending(x => x.LastActive)
    };



    return await PaginationHelper.CreateAsync(
      query,
      memberParams.PageNumber,
      memberParams.PageSize
    );
  }

  public async Task<IReadOnlyList<Photo>> GetPhotosForMemberAsync(string memberId,string currentMemberId)
  {
    return await context.Members.Where(member => member.Id == memberId)
      .SelectMany(x => x.Photos)
      .Where(x => x.IsApproved || x.MemberId == currentMemberId)
      .ToListAsync();
  }

  public void Update(Member member)
  {
    context.Entry(member).State = EntityState.Modified;
  }

  public async Task<Member?> GetMemberByIdAsync(string id)
  {
    return await context.Members.FindAsync(id);
  }

  public async Task<Member?> GetMemberForUpdate(string id)
  {
    return await context.Members
    .Include(x => x.User)
    .Include(x => x.Photos)
    .SingleOrDefaultAsync(x => x.Id == id);
  }
}
