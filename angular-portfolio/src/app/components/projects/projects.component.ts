import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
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
export class ProjectsComponent implements OnInit {
  projectsData: Project[] = [];
  selectedProject: Project | null = null;
  isModalOpen = false;

  private http = inject(HttpClient);

  ngOnInit(): void {
    this.http.get<Project[]>('/api/v1/projects').subscribe({
      next: (data) => {
        this.projectsData = data;
      },
      error: (err) => {
        console.error('Error fetching projects:', err);
      }
    });
  }

  openModal(project: Project) {
    this.selectedProject = project;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedProject = null;
  }
}
