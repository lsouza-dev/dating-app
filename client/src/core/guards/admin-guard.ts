import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AccountService } from '../services/account-service';
import { toast } from 'ngx-sonner';

export const adminGuard: CanActivateFn = (route, state) => {
  const accountService = inject(AccountService)
  
  if(accountService.currentUser()?.roles?.includes("Admin") 
    || accountService.currentUser()?.roles?.includes("Moderator")) {
    
    return true;
  }else{
    toast.error("Unauthorized",{
      description: "Enter this area, you can't"
    })
    return false
  }
};
