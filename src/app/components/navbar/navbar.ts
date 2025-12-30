import { Component, Input, Output, EventEmitter } from '@angular/core';
import { SearchInputComponent } from '../search-input/search-input';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [SearchInputComponent],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  @Input() cartCount = 0;
  @Output() search = new EventEmitter<string>();
  @Output() cartClick = new EventEmitter<void>();

  onSearch(value: string) {
    this.search.emit(value);
  }

  onCartClick() {
    this.cartClick.emit();
  }
}
