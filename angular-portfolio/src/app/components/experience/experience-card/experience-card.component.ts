import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExperienceItem } from '../experience.interface';

@Component({
  selector: 'app-experience-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience-card.component.html',
  styleUrls: ['./experience-card.component.css']
})
export class ExperienceCardComponent {
  @Input() experience!: ExperienceItem;
}