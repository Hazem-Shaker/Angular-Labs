import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  selectedCategory = signal(0);
  totalAmount = signal(0);

  changeCategory(value: string) {
    this.selectedCategory.set(+value);
  }

  updateTotal(total: number) {
    this.totalAmount.set(total);
  }
}
