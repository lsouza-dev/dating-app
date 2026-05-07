using System;
using API.Data;
using API.Helpers;
using API.Interfaces;
using CloudinaryDotNet;
using CloudinaryDotNet.Actions;
using Microsoft.Extensions.Options;

namespace API.Services;

public class PhotoService : IPhotoService

{
  private readonly Cloudinary _cloudinary;
  private readonly AppDbContext _context;
  private readonly IPhotoRepository _photoRepository;

  public PhotoService(IOptions<CloudinarySettings> config, AppDbContext context, IPhotoRepository photoRepository)
  {
    var account = new Account(
      config.Value.CloudName,
      config.Value.ApiKey,
      config.Value.ApiSecret
    );

    this._cloudinary = new Cloudinary(account);
    this._context = context;
    this._photoRepository = photoRepository;
  }
  public async Task<DeletionResult> DeletePhotoAsync(string publicId)
  {
    var deleteParams = new DeletionParams(publicId);
    return await _cloudinary.DestroyAsync(deleteParams);
  }

  public async Task<ImageUploadResult> UploadPhotoAsync(IFormFile file)
  {
    Console.WriteLine(file);
    var uploadResult = new ImageUploadResult();
    if (file.Length > 0)
    {
      await using var stream = file.OpenReadStream();
      var uploadParams = new ImageUploadParams
      {
        File = new FileDescription(file.FileName, stream),
        Transformation = new Transformation().Height(500).Width(500).Crop("fill").Gravity("face"),
        Folder = "dating-app"
      };

      uploadResult = await _cloudinary.UploadAsync(uploadParams);

    }
    return uploadResult;
  }

  public async Task<bool> ApprovePhoto(int photoId)
  {
    var photo = await _photoRepository.GetPhotoById(photoId);
    if (photo == null) throw new Exception("We don't find a photo with this id");

    photo.IsApproved = true;

    if (await _context.SaveChangesAsync() > 0) return true;

    throw new Exception("An error ocurred when approve the photo");
  }


  public async Task<bool> RejectPhoto(int photoId)
  {
    var photo = await _photoRepository.GetPhotoById(photoId);
    if (photo == null) throw new Exception("We don't find a photo with this id");

    await DeletePhotoAsync(photo.PublicId!);
    _photoRepository.RemovePhoto(photo);
    if(await _context.SaveChangesAsync() > 0) return true;
    throw new Exception("An error occurred during the photo rejection");
  }  

}
