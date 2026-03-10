import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' // แปลว่า Service นี้ใช้งานได้จากทุกหน้าเว็บ
})
export class LibraryService {
  // 1. เก็บข้อมูลหนังสือไว้ที่ส่วนกลาง
  private books = [
    { id: 'B001', title: 'การเขียนโปรแกรมเชิงวัตถุ', author: 'สมชาย ใจดี', category: 'technology', status: 'ว่าง' },
    { id: 'B002', title: 'ประวัติศาสตร์ไทยยุคใหม่', author: 'รักชาติ ยิ่งชีพ', category: 'history', status: 'ถูกยืม' },
    { id: 'B003', title: 'แฮร์รี่ พอตเตอร์ ภาค 1', author: 'J.K. Rowling', category: 'fiction', status: 'ว่าง' }
  ];

  // 2. เก็บข้อมูลผู้แต่งไว้ที่ส่วนกลาง
  private authors = [
    { id: 'A001', name: 'J.K. Rowling', nationality: 'สหราชอาณาจักร', bio: 'ผู้เขียนวรรณกรรมเยาวชนชื่อดัง', bookCount: 7 },
    { id: 'A002', name: 'สมชาย ใจดี', nationality: 'ไทย', bio: 'ผู้เชี่ยวชาญด้าน IT และการเขียนโปรแกรม', bookCount: 3 },
    { id: 'A003', name: 'Robert C. Martin', nationality: 'สหรัฐอเมริกา', bio: 'ผู้ริเริ่มแนวคิด Clean Code', bookCount: 5 }
  ];

  constructor() { }

  // --- ฟังก์ชันสำหรับให้หน้าเว็บต่างๆ มาเรียกใช้ ---

  // ขอข้อมูลหนังสือทั้งหมด
  getBooks() {
    return this.books;
  }

  // ขอข้อมูลผู้แต่งทั้งหมด
  getAuthors() {
    return this.authors;
  }

  // เพิ่มหนังสือเล่มใหม่
  addBook(book: any) {
    this.books.unshift(book);
  }

  // เพิ่มผู้แต่งคนใหม่
  addAuthor(author: any) {
    this.authors.unshift(author);
  }

  // 1. เพิ่มข้อมูลจำลองของหมวดหมู่
  private categories = [
    { id: 'C001', value: 'fiction', name: 'นิยาย / วรรณกรรม', description: 'รวมเรื่องสั้น นวนิยาย และวรรณกรรมแปล' },
    { id: 'C002', value: 'education', name: 'ตำราเรียน / การศึกษา', description: 'หนังสือประกอบการเรียน คู่มือเตรียมสอบ' },
    { id: 'C003', value: 'technology', name: 'วิทยาศาสตร์ / เทคโนโลยี', description: 'คอมพิวเตอร์ โปรแกรมมิ่ง วิศวกรรม' },
    { id: 'C004', value: 'history', name: 'ประวัติศาสตร์', description: 'ประวัติศาสตร์ไทยและสากล' }
  ];

  // 2. ฟังก์ชันสำหรับขอข้อมูลหมวดหมู่
  getCategories() {
    return this.categories;
  }

  // 3. ฟังก์ชันเพิ่มหมวดหมู่ใหม่
  addCategory(category: any) {
    this.categories.unshift(category);
  }
}

