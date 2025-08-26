import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserInfo } from './model';

@Injectable({
  providedIn: 'root'
})
export class CommonServiceService {

  JsonData= 'https://microsoftedge.github.io/Demos/json-dummy-data/64KB.json';

  constructor(private https:HttpClient) { 
  }

getJsonData(): Observable<UserInfo[]> {
  return this.https.get<UserInfo[]>(this.JsonData);
}
}

