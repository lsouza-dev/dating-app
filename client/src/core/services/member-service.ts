import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { EditableMember, Member, MemberParams } from '../../types/member';
import { Photo } from '../../types/photo';
import { tap } from 'rxjs';
import { PaginatedResult } from '../../types/pagination';

@Injectable({
  providedIn: 'root',
})
export class MemberService {
  private http = inject(HttpClient)
  private baseUrl = environment.apiUrl;
  editMode = signal(false)
  member = signal<Member | null>(null);

  getMembers(memberParams:MemberParams){
    let params = new HttpParams();
    params = params.append('pageNumber',memberParams.pageNumber)
    params = params.append('pageSize',memberParams.pageSize)
    params = params.append('minAge',memberParams.minAge)
    params = params.append('maxAge',memberParams.maxAge)
    params = params.append('orderBy',memberParams.orderBy)
    params = params.append('orderDirection',memberParams.orderDirection)

    if(memberParams.city) params = params.append('city',memberParams.city);
    if(memberParams.country) params = params.append('country',memberParams.country);
    if(memberParams.gender) params = params.append('gender',memberParams.gender);
    if(memberParams.displayName) params = params.append('displayName',memberParams.displayName);
    

    return this.http.get<PaginatedResult<Member>>(this.baseUrl + 'members',{params}).pipe(
      tap(() => {
        localStorage.setItem('filters',JSON.stringify(memberParams))
      })
    );
  }

  getMember(id:string){
    return this.http.get<Member>(this.baseUrl + 'members/' + id)
    .pipe(
      tap(member => {
        this.member.set(member)
      })
    );
  }


  getMemberPhotos(memberId:string){
    return this.http.get<Photo[]>(this.baseUrl + 'members/' + memberId + '/photos')
  }

  updateMember(updatedMember:EditableMember){
    return this.http.put(this.baseUrl + 'members',updatedMember)
  }

  uploadPhoto(file:File){
    const formData = new FormData()
    formData.append('file',file)
    return this.http.post<Photo>(this.baseUrl + 'members/add-photo',formData)
  }

  setMainPhoto(photo:Photo){
    return this.http.put(this.baseUrl + 'members/set-main-photo/' + photo.id,{})
  }

  deletePhoto(photoId:number){
    return this.http.delete(this.baseUrl  + 'members/delete-photo/' + photoId);
  }
}
