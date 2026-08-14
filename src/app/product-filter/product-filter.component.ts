import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-product-filter',
  imports: [CommonModule],
  templateUrl: './product-filter.component.html',
  styleUrl: './product-filter.component.css'
})
export class ProductFilterComponent implements OnChanges {
  @Input() filterValue: number = 0;

  products = [
    { name: 'Dell', price: 2000 },
    { name: 'HP', price: 4000 },
    { name: 'Samsung', price: 3000 },
    { name: 'Logitech G102', price: 500 },
  ];
 
  filteredProducts = [...this.products];
 
  ngOnChanges(changes: SimpleChanges) {
    this.filteredProducts = this.products.filter(
      p => p.price >= this.filterValue
    );
  }
}
