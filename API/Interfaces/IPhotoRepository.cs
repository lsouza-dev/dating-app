using System;
using API.Entities;

namespace API.Interfaces;

public interface IPhotoRepository
{
  Task<List<Photo>> GetUnnaprovedPhotos();
  Task<Photo?> GetPhotoById(int photoId);
  void RemovePhoto(Photo photo);
}
