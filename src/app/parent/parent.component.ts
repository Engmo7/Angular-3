import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductFilterComponent } from '../product-filter/product-filter.component';

@Component({
  selector: 'app-parent',
  imports: [FormsModule, ProductFilterComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
  priceFilter: number = 0;
}
