import { Component, inject, OnInit, signal } from '@angular/core';
import { LikesService } from '../../core/services/likes-service';
import { Member } from '../../types/member';
import { toast } from 'ngx-sonner';
import { MemberCard } from "../members/member-card/member-card";
import { LikeParams } from '../../types/like';
import { PaginatedResult } from '../../types/pagination';
import { Paginator } from "../../shared/paginator/paginator";
import { AccountService } from '../../core/services/account-service';

@Component({
  selector: 'app-lists',
  imports: [MemberCard, Paginator],
  templateUrl: './lists.html',
  styleUrl: './lists.css',
})
export class Lists {
  private likesService = inject(LikesService)
  protected members = signal<PaginatedResult<Member> | null>( null)
  tabs = [
    {label:'Liked', value: 'liked'},
    {label:'Liked me', value: 'likedBy'},
    {label:'Mutual', value: 'mutual'}
  ]
  likeParams = new LikeParams()

  constructor(){
    this.loadLikes()
  }

  setPredicate(predicate:string){
    if(this.likeParams.predicate !== predicate){
      this.likeParams.predicate = predicate
      this.likeParams.pageNumber = 1
      this.loadLikes()
    }
  }

  loadLikes(){
    this.likesService.getLikes(this.likeParams).subscribe({
      next: members => {
        localStorage.setItem('likeParams',JSON.stringify(this.likeParams))
        this.members.set(members)
      },
      error: err => toast.error('Error!',{
        description: err
      })
    })
  }

  onPageChange(event: {pageSize:number,pageNumber:number}){
    this.likeParams.pageSize = event.pageSize
    this.likeParams.pageNumber = event.pageNumber
    this.loadLikes()
  }
}



