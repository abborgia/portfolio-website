import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExperienceCardComponent } from './experience-card/experience-card.component';
import { ExperienceItem } from './experience.interface';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, ExperienceCardComponent],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
  experienceData: ExperienceItem[] = [
    {
      title: 'Ingeniero, Lider Departamento de Desarrollo, Soporte e Infraestructura',
      company: 'Multi Company',
      duration: 'Agosto 2022 - Presente',
      description: 'Como Ingeniero de Sistemas y líder del Departamento de TI en Multi Company, he desarrollado y gestionado proyectos clave que han transformado la infraestructura tecnológica y los procesos de las empresas del holding...',
      companyLogo: 'img-experience/multiCompany.jpg'
    },
    {
      title: 'Ingeniero de software',
      company: 'Ilustre Municipalidad de Macul',
      duration: 'Agosto 2022 - Noviembre 2022',
      description: 'Responsable del análisis, desarrollo y pruebas de nuevas funcionalidades orientadas a la mejora del servicio al ciudadano.',
      companyLogo: 'img-experience/macul.png' 
    },
    {
      title: 'Analista de Proyecto',
      company: 'Holding Incosec (Cadena Comercial OXXO)',
      duration: 'Abril 2019 - Enero 2021',
      description: 'Administración y optimización de bases de datos de transacciones comerciales (SQL Server, MySQL). Automatización de limpieza de datos, reducción de procesos manuales en un 40%.',
      companyLogo: 'img-experience/oxxo.png' 
    },
    {
      title: 'Coordinador administrativo',
      company: 'BNP Paribas Cardif',
      duration: 'Noviembre 2010 - Marzo 2017',
      description: 'Creación, desarrollo y análisis de datos e informes además del seguimiento para cumplimiento de estándares de servicio y proveer información para la toma de decisiones y apoyo en la mejora de procesos.',
      companyLogo: 'img-experience/bnp.png' 
    }
  ];
}