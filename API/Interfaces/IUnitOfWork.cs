using System;
using API.Data.Repositories;

namespace API.Interfaces;

public interface IUnitOfWork
{
  IMemberRepository MemberRepository {get;}
  IMessageRepository MessageRepository {get;}
  ILikesRepository LikeRepository {get;}
  IPhotoRepository PhotoRepository {get;}

  Task<bool> Complete();
  bool HasChanges();
}
