import { Component, OnInit } from '@angular/core'; // เพิ่ม OnInit
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
// นำเข้า LibraryService ที่เราเพิ่งสร้าง
import { LibraryService } from '../../services/library';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './books.html'
})
export class BooksComponent implements OnInit {
  bookForm = new FormGroup({
    title: new FormControl('', Validators.required),
    author: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required)
  });

  // สร้างตัวแปรมารับข้อมูล (แต่ไม่ต้องใส่ข้อมูลจำลองแล้ว)
  bookList: any[] = [];

  // เรียกใช้ Service ผ่าน Constructor
  constructor(private libraryService: LibraryService) {}

  // ฟังก์ชันนี้จะทำงานอัตโนมัติตอนเปิดหน้าเว็บนี้ขึ้นมา
  ngOnInit() {
    // ไปขอข้อมูลหนังสือจาก Service มาใส่ในตาราง
    this.bookList = this.libraryService.getBooks();
  }

  onSubmit() {
    if (this.bookForm.valid) {
      const newBook = {
        id: 'B00' + (this.bookList.length + 1),
        title: this.bookForm.value.title || '',
        author: this.bookForm.value.author || '',
        category: this.bookForm.value.category || '',
        status: 'ว่าง'
      };
      
      // ส่งข้อมูลใหม่ไปให้ Service บันทึก
      this.libraryService.addBook(newBook);
      
      // ล้างฟอร์ม
      this.bookForm.reset();
      this.bookForm.get('category')?.setValue('');
    }
  }

  getCategoryName(cat: string): string {
    const categories: any = {
      'fiction': 'นิยาย/วรรณกรรม',
      'education': 'การศึกษา',
      'technology': 'เทคโนโลยี',
      'history': 'ประวัติศาสตร์'
    };
    return categories[cat] || cat;
  }
}