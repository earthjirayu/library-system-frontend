import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  // นำเข้าระบบจัดการหน้าเว็บของ Angular (ไม่ต้องเอา BooksComponent มาใส่ตรงนี้แล้ว เพราะมันจะไปโผล่ผ่าน RouterOutlet แทน)
  imports: [RouterOutlet, RouterLink, RouterLinkActive], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'library-system';
}