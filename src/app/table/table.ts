import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table.html',
  styleUrls: ['./table.css']
})
export class TableComponent {
  datalist = [
    { id: 1, name: 'John Doe', age: 20, income: 1000 },
    { id: 2, name: 'James Foo', age: 25, income: 3500 }
  ];

  filteredList = [...this.datalist]; // show all data by default
  searchText: string = '';

  applyCreditCard(id: number) {
    console.log('Applied credit card for ID:', id);
  }

  filterData() {
    const query = this.searchText.trim().toLowerCase();
    if (query === '') {
      this.filteredList = [...this.datalist];
    } else {
      this.filteredList = this.datalist.filter(item =>
        item.name.toLowerCase().includes(query)
      );
    }
  }
}

/* import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-table',
  standalone: true, 
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrls: ['./table.css']

})
export class TableComponent {
  dataList = [
    { id: 1, name: 'John Doe', age: 20, income: 1000 },
    { id: 2, name: 'James Foo', age: 25, income: 3500 }
  ];

  applyCreditCard(id: number) {
    console.log('Applied credit card for ID:', id);
  }
}
 */