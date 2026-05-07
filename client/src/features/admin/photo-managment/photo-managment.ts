import { Component, inject, OnInit, signal } from '@angular/core';
import { AdminService } from '../../../core/services/admin-service';
import { Photo } from '../../../types/photo';
import { ConfirmDialogService } from '../../../core/services/confirm-dialog-service';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-photo-managment',
  imports: [],
  templateUrl: './photo-managment.html',
  styleUrl: './photo-managment.css',
})
export class PhotoManagment implements OnInit {
  protected adminService = inject(AdminService);
  unnaprovedPhotos = signal<Photo[]>([]);
  protected confirmDialog = inject(ConfirmDialogService);
  protected isLoading = signal<boolean>(false);
  protected currentPhoto = signal<Photo|null>(null)
  protected action = "approve";

  ngOnInit(): void {
    this.loadUnnaprovedPhotos();
  }

  async confirmApprove(photo: Photo) {
    const ok = await this.confirmDialog.confirm('Are you sure you want to approve that image?');
    if (ok) this.approvePhoto(photo);
  }

  async confirmReject(photo: Photo) {
    const ok = await this.confirmDialog.confirm('Are you sure you want to reject that image?');
    if (ok) this.rejectPhoto(photo);
  }

  loadUnnaprovedPhotos() {
    this.adminService.getUnnaprovedPhotos().subscribe({
      next: (photos) => this.unnaprovedPhotos.set(photos),
    });
  }

  async rejectPhoto(photo: Photo) {
    this.action = "approve"
    this.currentPhoto.set({
      ...photo
    })
    this.isLoading.set(true);
    await this.adminService.rejectPhoto(photo.id).subscribe({
      next: () => {
        this.unnaprovedPhotos.update(photos => photos.filter(x => x.id !== photo.id))
        toast.success("Photo rejected successfully")
      },
      complete: () => {
        this.isLoading.set(false);
        this.currentPhoto.set(null)
        this.action = ""
      }
    });
  }

  async approvePhoto(photo: Photo) {
    this.action = "approve"
    this.currentPhoto.set({
      ...photo
    })
    this.isLoading.set(true);
    await this.adminService.approvePhoto(photo.id).subscribe({
      next: () => {
        this.unnaprovedPhotos.update(photos => photos.filter(x => x.id !== photo.id))
        toast.success("Photo approved successfully")
      },
      complete: () => {
        this.isLoading.set(false);
        this.currentPhoto.set(null)
        this.action = ""
      }
    });
  }
}
