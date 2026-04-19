import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const newReq = req.clone({
    setHeaders: {
      Authorization: 'Bearer ABC',
    },
  });

  return next(newReq);
};
