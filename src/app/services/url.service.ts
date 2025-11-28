import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UrlService {

  constructor() { }
  LOGIN_API = 'https://dummyjson.com/auth/login'
  REFRESH_TOKEN_API = 'https://dummyjson.com/auth/refresh'
  GET_TASK = 'https://jsonplaceholder.typicode.com/todos'
}
