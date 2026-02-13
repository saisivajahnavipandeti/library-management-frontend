import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class BooksService {

  private API = 'http://localhost:3000/books';

  constructor(private http: HttpClient) {}

  getBooks() {
    return this.http.get<any[]>(this.API);
  }

  addBook(data: { title: string; author: string }) {
    return this.http.post(this.API, data);
  }

  borrowBook(id: string) {
    return this.http.post(`${this.API}/borrow/${id}`, {});
  }
}
