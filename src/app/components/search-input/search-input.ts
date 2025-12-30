import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-input',
  standalone: true,
  imports: [FormsModule],  
  templateUrl: './search-input.html',
  styleUrl: './search-input.css'
})
export class SearchInputComponent {
  searchValue = '';

  @Output() search = new EventEmitter<string>();

  onInput() {
    this.search.emit(this.searchValue);
  }
}
