import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { ProjectDetails } from '../../shared/types/project-details';

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  templateUrl: './projects.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './projects.component.scss',
  host: {
    '(document:click)': 'closeDropdowns()',
    '(document:keydown.escape)': 'closeDropdowns()',
  },
})
export class ProjectsComponent {
  private router = inject(Router);
  private projectService = inject(ProjectService);

  readonly featuredOnly = input<boolean>(false);

  readonly allProjects: ProjectDetails[] = this.projectService.getProjects();
  readonly categories: string[] = Array.from(
    new Set(this.allProjects.map((p) => p.category))
  ).sort();
  readonly years: number[] = Array.from(
    new Set(this.allProjects.map((p) => p.year))
  ).sort((a, b) => b - a);
  readonly languages: string[] = Array.from(
    new Set(this.allProjects.map((p) => p.language))
  ).sort();

  readonly languageIcons: Record<string, string> = {
    Kotlin: 'technologies/kotlin.svg',
    Python: 'technologies/python.svg',
    R: 'technologies/r.svg',
    TypeScript: 'technologies/typescript.svg',
  };

  readonly searchQuery = signal('');
  readonly activeCategory = signal('');
  readonly activeYear = signal<number | ''>('');
  readonly activeLanguage = signal('');
  readonly openDropdown = signal<'year' | 'language' | null>(null);

  readonly hasActiveFilters = computed(
    () =>
      Boolean(
        this.searchQuery().trim() ||
          this.activeCategory() ||
          this.activeYear() ||
          this.activeLanguage()
      )
  );

  readonly filteredProjects = computed(() => {
    if (this.featuredOnly()) {
      return this.allProjects.slice(0, 6);
    }

    const q = this.searchQuery().trim().toLowerCase();
    const cat = this.activeCategory();
    const yr = this.activeYear();
    const lang = this.activeLanguage();

    return this.allProjects.filter((p) => {
      if (cat && p.category !== cat) {
        return false;
      }
      if (yr && p.year !== yr) {
        return false;
      }
      if (lang && p.language !== lang) {
        return false;
      }
      if (q) {
        const haystack = [
          p.title,
          p.description,
          p.category,
          p.language,
          ...p.techStack,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  });

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
  }

  toggleDropdown(menu: 'year' | 'language', event: Event): void {
    event.stopPropagation();
    this.openDropdown.update((current) => (current === menu ? null : menu));
  }

  closeDropdowns(): void {
    if (this.openDropdown() !== null) {
      this.openDropdown.set(null);
    }
  }

  selectYear(year: number | ''): void {
    this.activeYear.set(year);
    this.openDropdown.set(null);
  }

  selectLanguage(lang: string): void {
    this.activeLanguage.set(lang);
    this.openDropdown.set(null);
  }

  filterByCategory(cat: string): void {
    this.activeCategory.set(cat);
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.activeCategory.set('');
    this.activeYear.set('');
    this.activeLanguage.set('');
    this.openDropdown.set(null);
  }

  viewProject(projectId: string): void {
    this.router.navigate([`/project-details/${projectId}`]);
  }
}
