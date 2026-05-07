using System;
using API.Entities;
using API.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace API.Data.Repositories;

public class PhotoRepository(AppDbContext context) : IPhotoRepository
{
  public async Task<Photo?> GetPhotoById(int photoId)
  {
    return await context.Photos
    .FindAsync(photoId);
  }

  public async Task<List<Photo>> GetUnnaprovedPhotos()
  {
    return await context.Photos
      .Where(x => x.IsApproved == false)
      .ToListAsync();
  }

  public void RemovePhoto(Photo photo)
  {
    context.Photos.Remove(photo);
  }
}
