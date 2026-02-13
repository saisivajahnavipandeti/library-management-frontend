import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { BooksService } from '../services/books.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-dashboard.component.html',
})
export class AdminDashboardComponent implements OnInit {

  books: any[] = [];

  form = this.fb.group({
    title: ['', Validators.required],
    author: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private booksService: BooksService
  ) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.booksService.getBooks()
      .subscribe(data => this.books = data);
  }

  addBook() {
    if (this.form.invalid) return;

    this.booksService.addBook(this.form.value as any)
      .subscribe(() => {
        this.form.reset();
        this.loadBooks();
      });
  }
}
