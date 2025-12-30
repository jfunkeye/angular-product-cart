import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Needed for ngModel in search
import { NavbarComponent } from './components/navbar/navbar';
import { ProductCardComponent } from './components/product-card/product-card';
import { Product } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, ProductCardComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  searchQuery = '';
  cart: Product[] = [];
  cartOpen = false;

  products: Product[] = [
    { id: 1, name: 'Wireless Headphones', description: 'Premium noise-cancelling wireless headphones with 30-hour battery life', price: 199.99, imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
    { id: 2, name: 'Smartphone Pro', description: 'Latest flagship smartphone with advanced camera system', price: 999.99, imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400' },
    { id: 3, name: 'Laptop Ultra', description: 'Thin and light laptop with powerful processor and long battery', price: 1299.99, imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400' },
    { id: 4, name: 'Smart Watch', description: 'Fitness tracker with heart rate monitor and GPS', price: 299.99, imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
    { id: 5, name: 'Bluetooth Speaker', description: 'Portable waterproof speaker with 360° sound', price: 89.99, imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400' },
    { id: 6, name: 'Gaming Mouse', description: 'High precision gaming mouse with RGB lighting', price: 59.99, imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400' }
  ];

  get filteredProducts() {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  onSearch(query: string) {
    this.searchQuery = query;
  }

  onProductSelect(product: Product) {
    if (!this.cart.find(p => p.id === product.id)) {
      this.cart.push(product);
    }
  }

  isSelected(product: Product): boolean {
    return this.cart.some(p => p.id === product.id);
  }

  toggleCart() {
    this.cartOpen = !this.cartOpen;
  }

  removeFromCart(product: Product) {
    this.cart = this.cart.filter(p => p.id !== product.id);
  }

  get cartTotal() {
    return this.cart.reduce((sum, p) => sum + p.price, 0).toFixed(2);
  }
}
