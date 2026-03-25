import { Component, OnInit, input, output, inject, computed, effect } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { IProduct } from '../../models/iproduct';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product',
  imports: [FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  categoryId = input<number>(0);
  totalAmount = output<number>();

  prdService = inject(ProductService);

  ngOnInit() {}

  newProduct: IProduct = {
    id: 0,
    name: '',
    price: 0,
    description: '',
    imageUrl: '',
    category: 0,
  };

  filteredProducts = computed(() => {
    return this.prdService.getFilteredProducts(this.categoryId());
  });

  constructor() {
    effect(() => {
      this.totalAmount.emit(this.prdService.getTotal(this.categoryId()));
    });
  }

  addProduct(product: IProduct, form: NgForm) {
    this.prdService.addProduct(product);
    form.resetForm();
  }
}
