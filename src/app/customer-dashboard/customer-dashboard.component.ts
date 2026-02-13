import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-dashboard.component.html',
})
export class CustomerDashboardComponent implements OnInit {

  books: any[] = [];
  errorMsg = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.http.get<any[]>('http://localhost:3000/books')
      .subscribe({
        next: (data) => this.books = data,
        error: () => this.errorMsg = 'Failed to load books'
      });
  }

  borrowBook(id: string) {
    this.http.post(`http://localhost:3000/books/borrow/${id}`, {})
      .subscribe({
        next: () => this.loadBooks(),
        error: () => alert('Book not available')
      });
  }
}
