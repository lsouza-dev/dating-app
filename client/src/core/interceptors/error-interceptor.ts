import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { toast } from 'ngx-sonner';
import { catchError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((err) => {
      if (err) {
        switch (err.status) {
          case 500:
            const navigationExtra: NavigationExtras = { state: { error: err.error } };
            router.navigateByUrl('/server-error', navigationExtra);
            break;
          case 400:
            if (err.error.errors) {
              console.log(err);
              const modelStateErrors = [];
              for (const key in err.error.errors) {
                if (err.error.errors[key]) {
                  modelStateErrors.push(err.error.errors[key]);
                }
              }
              throw modelStateErrors.flat();
            } else {
              toast.error('Erro!', {
                description: err.error ?? 'Bad Request',
              });
            }

            break;
          case 401:
            toast.error('Erro!', {
              description: err.error.title ?? 'Unauthorized',
            });
            break;
          case 404:
            router.navigateByUrl('/not-found');
            break;
          default:
            toast.error('Erro!', {
              description: err.error.message ?? 'Something went wrong',
            });
        }
      }

      throw err;
    }),
  );
};
