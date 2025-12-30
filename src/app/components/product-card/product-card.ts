import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
  
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() selected = false;
  @Output() select = new EventEmitter<Product>();

  onSelect() {
    this.select.emit(this.product);
  }
}
