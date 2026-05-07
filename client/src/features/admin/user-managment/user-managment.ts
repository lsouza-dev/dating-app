import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { AdminService } from '../../../core/services/admin-service';
import { User } from '../../../types/user';
import { NotExpr } from '@angular/compiler';
import { HttpParams } from '@angular/common/http';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-user-managment',
  imports: [],
  templateUrl: './user-managment.html',
  styleUrl: './user-managment.css',
})
export class UserManagment  implements OnInit{
  @ViewChild('rolesModal') rolesModal!:ElementRef<HTMLDialogElement>;
  private adminService = inject(AdminService)
  protected users = signal<User[]>([])
  protected availableRoles = ['Member','Moderator','Admin']
  protected selectedUser: User | null = null

  ngOnInit(): void {
    this.getUserWithRoles()  
  }

  getUserWithRoles(){
    this.adminService.getUserWithRoles().subscribe({
      next: users => this.users.set(users)
    })
  }
  
  openRolesModal(user:User){
    this.selectedUser = {
      ...user,
      roles: [...user.roles]
    };
    this.rolesModal.nativeElement.showModal();
  }

  toggleRole(event:Event,role:string){
    if(!this.selectedUser) return;
    const isCheked = (event.target as HTMLInputElement).checked
    if(isCheked){
      this.selectedUser.roles.push(role)
    }else{
      this.selectedUser.roles = this.selectedUser.roles.filter(r => r !== role)
    }
  }

  updateUserRoles(){
    if(!this.selectedUser) return;
    this.adminService.updateUserRoles(this.selectedUser.id,this.selectedUser.roles).subscribe({
      next: updatedRoles => {
        this.users.update(users => users.map(u => {
          if(u.id === this.selectedUser?.id) u.roles = updatedRoles
          return u;
        }))
        this.rolesModal.nativeElement.close()
        toast.success('Roles updated')
      },
      error: err => toast.error('Failed to update roles',{
        description: err
      })
    })
  }
}
