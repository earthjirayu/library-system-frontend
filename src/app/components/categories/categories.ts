import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { LibraryService } from '../../services/library'; // นำเข้า Service ให้ถูก path นะครับ!

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categories.html'
})
export class CategoriesComponent implements OnInit {
  categoryForm = new FormGroup({
    name: new FormControl('', Validators.required),
    value: new FormControl('', Validators.required), // ค่าภาษาอังกฤษสำหรับนำไปใช้ต่อหลังบ้าน
    description: new FormControl('')
  });

  categoryList: any[] = [];

  constructor(private libraryService: LibraryService) {}

  ngOnInit() {
    this.categoryList = this.libraryService.getCategories();
  }

  onSubmit() {
    if (this.categoryForm.valid) {
      const newCategory = {
        id: 'C00' + (this.categoryList.length + 1),
        name: this.categoryForm.value.name || '',
        value: this.categoryForm.value.value || '',
        description: this.categoryForm.value.description || ''
      };
      
      this.libraryService.addCategory(newCategory);
      this.categoryForm.reset();
    }
  }
}