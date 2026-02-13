import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BooksService } from '../services/books.service';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-dashboard.component.html',
})
export class CustomerDashboardComponent implements OnInit {

  books: any[] = [];
  errorMsg = '';

  constructor(private booksService: BooksService) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.booksService.getBooks().subscribe({
      next: (data) => this.books = data,
      error: () => this.errorMsg = 'Failed to load books'
    });
  }

  borrowBook(id: string) {
    this.booksService.borrowBook(id).subscribe({
      next: () => this.loadBooks(),
      error: () => alert('Book not available')
    });
  }
}
