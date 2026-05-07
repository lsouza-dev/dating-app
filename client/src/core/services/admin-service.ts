import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { User } from '../../types/user';
import { Photo } from '../../types/photo';
import { toast } from 'ngx-sonner';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private baseUrl = environment.apiUrl
  private http = inject(HttpClient);

  getUserWithRoles(){
    return this.http.get<User[]>(this.baseUrl + 'admin/users-with-roles')
  }

  updateUserRoles(userId:string,roles:string[]){
    return this.http.post<string[]>(this.baseUrl + 'admin/edit-roles/' + userId + '?roles=' + roles,{})
  }

  getUnnaprovedPhotos(){
    return this.http.get<Photo[]>(this.baseUrl + "admin/photos-to-moderate",{withCredentials:true})
  }

  approvePhoto(photoId:number){
    return this.http.post(this.baseUrl + "admin/approve-photo/" + photoId,{},{withCredentials:true})
  }
  rejectPhoto(photoId:number){
    return this.http.post(this.baseUrl + "admin/reject-photo/" + photoId,{},{withCredentials:true})
  }
}
