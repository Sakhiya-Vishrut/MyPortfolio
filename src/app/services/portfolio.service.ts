import { Injectable, signal } from '@angular/core';
import {
  NAV_ITEMS,
  CORE_TECH,
  BIO_PARAGRAPHS,
  SKILL_PILLARS,
  SKILL_CATEGORIES,
  GROWTH_PATH,
  EXPERIENCES,
  EDUCATION_ITEMS,
  WORKFLOW_STEPS,
  SMALLER_PROJECTS,
  GITHUB_BUILT_ITEMS,
  SOCIAL_LINKS,
  PROJECTS,
  NavItem,
  SkillPillar,
  SkillCategory,
  ExperienceItem,
  EducationItem,
  WorkflowStep,
  SmallerProject,
  ProjectItem
} from '../models/portfolio.models';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  readonly navItems: NavItem[] = NAV_ITEMS;
  readonly coreTech: string[] = CORE_TECH;
  readonly bioParagraphs: string[] = BIO_PARAGRAPHS;
  readonly skillPillars: SkillPillar[] = SKILL_PILLARS;
  readonly skillCategories: SkillCategory[] = SKILL_CATEGORIES;
  readonly growthPath: string[] = GROWTH_PATH;
  readonly experiences: ExperienceItem[] = EXPERIENCES;
  readonly educationItems: EducationItem[] = EDUCATION_ITEMS;
  readonly workflowSteps: WorkflowStep[] = WORKFLOW_STEPS;
  readonly smallerProjects: SmallerProject[] = SMALLER_PROJECTS;
  readonly githubBuiltItems: string[] = GITHUB_BUILT_ITEMS;
  readonly socialLinks = SOCIAL_LINKS;
  readonly projects: ProjectItem[] = PROJECTS;

  // Selected project for modal case study
  selectedProject = signal<ProjectItem | null>(null);

  openCaseStudy(project: ProjectItem): void {
    this.selectedProject.set(project);
  }

  closeCaseStudy(): void {
    this.selectedProject.set(null);
  }
}
