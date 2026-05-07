using System;
using API.Data.Repositories;
using API.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace API.Data;

public class UnityOfWork(AppDbContext context) : IUnitOfWork
{

  private IMemberRepository? _memberRepository { get; set; }
  private IMessageRepository? _messageRepository { get; set; }
  
  private ILikesRepository? _likeRepository { get; set; }
  private IPhotoRepository? _photoRepository { get; set; }


  public IMemberRepository MemberRepository => _memberRepository ??= new MemberRepository(context);

  public IMessageRepository MessageRepository => _messageRepository ??= new MessageRepository(context);

  public ILikesRepository LikeRepository => _likeRepository ??= new LikesRepository(context);
  public IPhotoRepository PhotoRepository => _photoRepository ??= new PhotoRepository(context);

  public async Task<bool> Complete()
  {
    try
    {
      return await context.SaveChangesAsync() > 0;
    }
    catch (DbUpdateException ex)
    {
      throw new Exception("An errror ocurred while saving changes:",ex);
    }
  }

  public bool HasChanges()
  {
    return context.ChangeTracker.HasChanges();
  }
}
