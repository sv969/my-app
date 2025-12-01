import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TitleService } from '../../services/title.service';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
  titleService = inject(TitleService);
  title = this.titleService.title;

  items: Item[] = [];
  private itemSvc = inject(ItemService);
  
  deleteEmployee(id: number): void {
    this.itemSvc.delete(id).subscribe({
      next: () => {
        this.ngOnInit();
        this.items = this.items.filter(i => i.id !== id);        
      },
      error: (err) => console.error('Delete request failed', err)
    });
  }

  updateEmployee(id: number): void {
    const updatedItem: Item = {
      name: 'Updated Name', salary: 60000};
    this.itemSvc.update(id, updatedItem).subscribe({
      next: () => {
        const idx = this.items.findIndex(i => i.id === id);
        if (idx > -1) {
          this.items[idx] = { ...this.items[idx], ...updatedItem } as Item;
        }
      },
      error: (err) => console.error('Update request failed', err)
    });
  }

  createEmployee(): void {
    const newItem: Item = {
      name: 'New Employee', department: 'CIVIL', salary: 50000}; 
    this.itemSvc.create(newItem).subscribe({
      next: (res) => {
        const createdItem = (res as any).data as Item; 
        this.items.push(createdItem);
      },
      error: (err) => console.error('Create request failed', err)
    });
  }

  ngOnInit(): void {
      this.itemSvc.list().subscribe({
        next: (res) => {
          if (res && Array.isArray((res as any).data)) {
            this.items = (res as any).data as Item[];
          } else if (Array.isArray(res)) {
            this.items = res as Item[];
          } else {
            this.items = [];
          }
        },
        error: (err) => {
          console.error('GetAll request failed', err);
          this.items = [];
        }
      });
  }
}
