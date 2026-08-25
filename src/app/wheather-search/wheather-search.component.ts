import { Component, output, signal } from '@angular/core';

@Component({
  selector: 'app-wheather-search',
  imports: [],
  templateUrl: './wheather-search.component.html',
  styleUrl: './wheather-search.component.css'
})
export class WheatherSearchComponent {
  search = signal<string>('');
  searchOut = output<string>();
  onSearch(){
    this.searchOut.emit(this.search())
  };
}
