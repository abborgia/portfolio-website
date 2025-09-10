import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Skill } from '../skill.interface';

@Component({
  selector: 'app-skill-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skill-item.component.html',
  styleUrls: ['./skill-item.component.css']
})
export class SkillItemComponent {
  @Input() skill!: Skill;
}