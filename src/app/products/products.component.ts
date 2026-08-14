import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductCardDirective } from '../product-card.directive';
import { CreditCardPipe } from '../credit-card.pipe';
import { IProducts } from '../models/iproducts'
@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule, ProductCardDirective, CreditCardPipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  searchName: string = '';
  selectedCategory: string = 'All Categories';
  purchaseDate: Date = new Date();
  cardNumber: string = '1234123412341234';

  categories = ['All Categories', 'Laptops', 'Accessories', 'Phones'];

  products: IProducts[] = [
    { id: 1, name: 'Dell', category: 'Laptops', icon: 'bi-laptop', price: 2000, quantity: 5 },
    { id: 2, name: 'HP', category: 'Accessories', icon: 'bi-headset', price: 4000, quantity: 0 },
    { id: 3, name: 'Samsung', category: 'Phones', icon: 'bi-phone', price: 3000, quantity: 3 },
    { id: 4, name: 'Logitech G102', category: 'Accessories', icon: 'bi-mouse2', price: 500, quantity: 1 },
  ];

  get filteredProducts() {
    return this.products.filter(p =>
      (this.selectedCategory === 'All Categories' || p.category === this.selectedCategory) &&
      p.name.toLowerCase().includes(this.searchName.toLowerCase())
    );
  }
  decreaseQuantity(product: IProducts): void {
    if (product.quantity > 0) {
      product.quantity--;
    }
  }
}
