import { Routes } from '@angular/router';
import { BooksComponent } from './components/books/books';
import { AuthorsComponent } from './components/authors/authors';
// 1. นำเข้า CategoriesComponent
import { CategoriesComponent } from './components/categories/categories'; 

export const routes: Routes = [
  { path: '', redirectTo: '/books', pathMatch: 'full' },
  { path: 'books', component: BooksComponent },
  { path: 'authors', component: AuthorsComponent },
  // 2. เพิ่มเส้นทางนี้ต่อท้าย
  { path: 'categories', component: CategoriesComponent }, 
];