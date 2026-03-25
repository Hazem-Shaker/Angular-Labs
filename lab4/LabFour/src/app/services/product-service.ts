import { Injectable } from '@angular/core';
import { IProduct } from '../models/iproduct';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  products: IProduct[] = [
    {
      id: 1,
      name: 'Product 1',
      price: 10.99,
      description: 'Description of Product 1',
      imageUrl:
        'https://tse2.mm.bing.net/th/id/OIP.Prda4vIukkTxOsiQMebcDgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 1,
    },
    {
      id: 2,
      name: 'Product 2',
      price: 19.99,
      description: 'Description of Product 2',
      imageUrl:
        'https://tse2.mm.bing.net/th/id/OIP.Prda4vIukkTxOsiQMebcDgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 2,
    },
    {
      id: 3,
      name: 'Product 3',
      price: 5.99,
      description: 'Description of Product 3',
      imageUrl:
        'https://tse2.mm.bing.net/th/id/OIP.Prda4vIukkTxOsiQMebcDgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 1,
    },
    {
      id: 4,
      name: 'Product 4',
      price: 29.99,
      description: 'Description of Product 4',
      imageUrl:
        'https://tse2.mm.bing.net/th/id/OIP.Prda4vIukkTxOsiQMebcDgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 3,
    },
    {
      id: 5,
      name: 'Product 5',
      price: 15.99,
      description: 'Description of Product 5',
      imageUrl:
        'https://tse2.mm.bing.net/th/id/OIP.Prda4vIukkTxOsiQMebcDgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 2,
    },
    {
      id: 6,
      name: 'Product 6',
      price: 9.99,
      description: 'Description of Product 6',
      imageUrl:
        'https://tse2.mm.bing.net/th/id/OIP.Prda4vIukkTxOsiQMebcDgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 1,
    },
    {
      id: 7,
      name: 'Product 7',
      price: 24.99,
      description: 'Description of Product 7',
      imageUrl:
        'https://tse2.mm.bing.net/th/id/OIP.Prda4vIukkTxOsiQMebcDgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 3,
    },
  ];

  getFilteredProducts(categoryId: number): IProduct[] {
    if (categoryId === 0) return this.products;
    return this.products.filter((p) => p.category === categoryId);
  }

  getTotal(categoryId: number): number {
    return +this.getFilteredProducts(categoryId)
      .reduce((sum, p) => sum + p.price, 0)
      .toFixed(2);
  }

  addProduct(product: IProduct) {
    this.products.push({ ...product });
  }
}
