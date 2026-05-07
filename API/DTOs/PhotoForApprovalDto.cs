using System;

namespace API.DTOs;

public class PhotoForApprovalDto
{
  public required int Id { get; set; }
  public required string Url { get; set; }
  public required string Username { get; set; }
  public required bool IsApproved { get; set; }
}
