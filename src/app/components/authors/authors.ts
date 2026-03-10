import { Component, OnInit } from '@angular/core'; // 1. นำเข้า OnInit
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
// 2. นำเข้า LibraryService
import { LibraryService } from '../../services/library';

@Component({
  selector: 'app-authors',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './authors.html'
})
export class AuthorsComponent implements OnInit {
  authorForm = new FormGroup({
    name: new FormControl('', Validators.required),
    nationality: new FormControl('', Validators.required),
    bio: new FormControl('')
  });

  // 3. เตรียมตัวแปรว่างๆ ไว้รับข้อมูลจาก Service
  authorList: any[] = [];

  // 4. เรียกใช้งาน Service
  constructor(private libraryService: LibraryService) {}

  // 5. ดึงข้อมูลอัตโนมัติตอนเปิดหน้านี้
  ngOnInit() {
    this.authorList = this.libraryService.getAuthors();
  }

  onSubmit() {
    if (this.authorForm.valid) {
      const newAuthor = {
        id: 'A00' + (this.authorList.length + 1),
        name: this.authorForm.value.name || '',
        nationality: this.authorForm.value.nationality || '',
        bio: this.authorForm.value.bio || '',
        bookCount: 0 
      };
      
      // 6. ส่งข้อมูลไปบันทึกที่ Service
      this.libraryService.addAuthor(newAuthor);
      this.authorForm.reset();
    }
  }
}