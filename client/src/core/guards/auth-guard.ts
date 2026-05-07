import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AccountService } from '../services/account-service';
import { toast } from 'ngx-sonner';

export const authGuard: CanActivateFn = () => {
  const accountService = inject(AccountService)
  if(accountService.currentUser()) return true
  else {
    toast.error('Tou shall not pass',{
      description: 'You need to be logged in to see that page'
    })
    return false
  }
};
