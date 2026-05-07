using System;
using CloudinaryDotNet.Actions;

namespace API.Interfaces;

public interface IPhotoService
{
  Task<ImageUploadResult> UploadPhotoAsync(IFormFile file);
  Task<DeletionResult> DeletePhotoAsync(string publicId);
  
  Task<bool> ApprovePhoto(int photoId);

  Task<bool> RejectPhoto(int photoId);
}
