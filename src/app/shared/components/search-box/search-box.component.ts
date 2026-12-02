import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'shared-search-box',
  templateUrl: './search-box.component.html',
  styles: ``,
})
export class SearchBoxComponent {
  @Input() placeholder: string = '';
  @Output() onValue: EventEmitter<string> = new EventEmitter();

  onInputChange(value: string) {
    if (value.length === 0) return;
    this.onValue.emit(value);
  }
}
