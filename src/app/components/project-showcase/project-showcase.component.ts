import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import {
  ProjectDetails,
  ProjectShowcase,
  ProjectShowcaseSpotlight,
} from '../../shared/types/project-details';

@Component({
  selector: 'app-project-showcase',
  imports: [RouterLink],
  templateUrl: './project-showcase.component.html',
  styleUrl: './project-showcase.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:keydown)': 'onKeydown($event)',
  },
})
export class ProjectShowcaseComponent {
  private sanitizer = inject(DomSanitizer);

  readonly project = input.required<ProjectDetails>();
  readonly showcase = input.required<ProjectShowcase>();

  readonly activeScreenshotIndex = signal<number | null>(null);
  readonly activeSpotlight = signal<ProjectShowcaseSpotlight | null>(null);
  readonly isLiveDemoActive = signal(false);

  readonly safeLiveDemoUrl = computed<SafeResourceUrl | null>(() => {
    const url = this.showcase().liveDemoUrl;
    return url ? this.sanitizer.bypassSecurityTrustResourceUrl(url) : null;
  });

  readonly activeScreenshot = computed(() => {
    const index = this.activeScreenshotIndex();
    const screenshots = this.showcase().screenshots;
    if (index === null || index < 0 || index >= screenshots.length) {
      return null;
    }
    return screenshots[index];
  });

  launchLiveDemo(): void {
    const url = this.showcase().liveDemoUrl;
    if (!url) {
      return;
    }
    if (window.innerWidth < 640) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    this.isLiveDemoActive.set(true);
  }

  closeLiveDemo(): void {
    this.isLiveDemoActive.set(false);
  }

  openLightbox(index: number): void {
    this.activeSpotlight.set(null);
    this.activeScreenshotIndex.set(index);
  }

  openSpotlightLightbox(spotlight: ProjectShowcaseSpotlight): void {
    this.activeScreenshotIndex.set(null);
    this.activeSpotlight.set(spotlight);
  }

  closeLightbox(): void {
    this.activeScreenshotIndex.set(null);
    this.activeSpotlight.set(null);
  }

  showPreviousScreenshot(event?: Event): void {
    event?.stopPropagation();
    const total = this.showcase().screenshots.length;
    const current = this.activeScreenshotIndex();
    if (current === null || total === 0) {
      return;
    }
    this.activeScreenshotIndex.set((current - 1 + total) % total);
  }

  showNextScreenshot(event?: Event): void {
    event?.stopPropagation();
    const total = this.showcase().screenshots.length;
    const current = this.activeScreenshotIndex();
    if (current === null || total === 0) {
      return;
    }
    this.activeScreenshotIndex.set((current + 1) % total);
  }

  onKeydown(event: KeyboardEvent): void {
    if (this.activeSpotlight() !== null) {
      if (event.key === 'Escape') {
        this.closeLightbox();
      }
      return;
    }

    if (this.activeScreenshotIndex() === null) {
      return;
    }

    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      this.showPreviousScreenshot();
    } else if (event.key === 'ArrowRight') {
      this.showNextScreenshot();
    }
  }
}
