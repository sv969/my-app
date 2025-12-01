import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Item } from '../models/item';

@Injectable({ providedIn: 'root' })
export class ItemService {
  // Change this base URL to your API endpoint
  private readonly base = 'http://localhost:5102/api/Employee';

  constructor(private http: HttpClient) {}

  // Note: these methods now return the raw HTTP observable (no pipe/map)
  // The component will subscribe and unwrap `{ data: [...] }` if necessary.
  list(): Observable<any> {
    return this.http.get(`${this.base}/GetAll`);
  }

  get(id: number): Observable<any> {
    return this.http.get(`${this.base}/GetByID/${id}`);
  }

  create(item: Item): Observable<any> {
    return this.http.post(`${this.base}/Add`, item);
  }

  update(id: number, item: Item): Observable<any> {
    return this.http.put(`${this.base}/Update`, item);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.base}/Delete/${id}`);
  }
}
