import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillItemComponent } from './skill-item/skill-item.component';
import { Skill } from './skill.interface';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, SkillItemComponent],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  skillsData: Skill[] = [
    { name: 'Python', logo: 'skills/python-240.png' },
    { name: 'Django', logo: 'skills/django-72.png' },
    { name: 'Angular', logo: 'skills/angular-240.png' },
    { name: 'PostgreSQL', logo: 'skills/postgresql-240.png' },
    { name: 'BPMN', logo: 'skills/bpm.png' },
    { name: 'Docker', logo: 'skills/docker-96.png' },
    { name: 'TypeScript', logo: 'skills/ts-240.png' },
    { name: 'Análisis de Datos', logo: 'skills/analisis-data-100.png' },
    { name: 'Ciberseguridad', logo: 'skills/ciberseguridad-100.png' },
    { name: 'Metodologías Ágiles', logo: 'skills/metodología-100.png' },
  ];
}