import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectCardComponent } from './project-card/project-card.component';
import { Project } from './project.interface';
import { ProjectModalComponent } from './project-modal/project-modal.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent, ProjectModalComponent],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projectsData: Project[] = [
    {
      name: 'AI-Powered Video Transcriber',
      description: 'Una solución de BPA (Business Process Automation) en Python que automatiza la transcripción de video, liberando recursos y permitiendo a los equipos de contenido analizar grandes volúmenes de información.',
      image: 'img-projects/automatic-transcription.webp',
      liveUrl: '#',
      sourceUrl: '#'
    },
    {
      name: 'Proyecto 2',
      description: 'Una breve descripción del proyecto, las tecnologías utilizadas y el problema que resolvió.',
      image: 'img-projects/AI-Powered-Mobile-Application.webp',
      liveUrl: '#',
      sourceUrl: '#'
    },
    {
      name: 'Proyecto 3',
      description: 'Una breve descripción del proyecto, las tecnologías utilizadas y el problema que resolvió.',
      image: 'img-projects/AI-in-mobile-app-development.webp',
      liveUrl: '#',
      sourceUrl: '#'
    }
  ];

  selectedProject: Project | null = null;
  isModalOpen = false;

  openModal(project: Project) {
    this.selectedProject = project;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedProject = null;
  }
}