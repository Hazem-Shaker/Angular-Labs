import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../product/product';
import { OrderService } from '../../services/order-service';

@Component({
  selector: 'app-order',
  imports: [FormsModule, Product],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements OnInit {
  ordService = inject(OrderService);

  ngOnInit() {}

  selectedCategory = this.ordService.selectedCategory;
  totalAmount = this.ordService.totalAmount;

  onCategoryChange(value: string) {
    this.ordService.changeCategory(value);
  }

  onTotalReceived(total: number) {
    this.ordService.updateTotal(total);
  }
}
