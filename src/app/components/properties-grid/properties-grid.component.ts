import { Component, input, output } from '@angular/core';
import { RoomVM } from '../../models/room-vm';
import { PropertyCardComponent } from '../property-card/property-card.component';

@Component({
  selector: 'app-properties-grid',
  imports: [PropertyCardComponent],
  templateUrl: './properties-grid.component.html',
  styleUrl: './properties-grid.component.css'
})
export class PropertiesGridComponent{
  
  rooms = input.required<RoomVM[]>(); 
  favoriteToggle = output<string>(); // roomId

}
