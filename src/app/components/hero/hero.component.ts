import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements OnDestroy {
  readonly emailCopied = signal(false);
  readonly email = 'er.rajpawar@gmail.com';

  readonly coreFocus = [
    'PyTorch & OpenCV',
    'FPN / U2-Net / YOLOv8 / SAM 2.1',
    'ONNX Runtime (WASM / INT8)',
    'Bayesian Stan & SBI',
    'Angular / NestJS / .NET',
  ];

  readonly impactMetrics: ImpactMetric[] = [
    {
      value: '1st Place',
      label: 'TU Start-up Award 2025',
      detail: '€6,000 Wilo-Foundation & €50,000 TU capital prize',
    },
    {
      value: '4-12 sec',
      label: 'On-Device Visual Inspection',
      detail: 'Tiled FPN (0.8670 val Dice) + ONNX WASM & OpenCV on iPhone 16 Pro (<60s SLA)',
    },
    {
      value: '~10x',
      label: 'Faster CV Labeling',
      detail: 'Dockerized Label Studio pre-annotation (SAM 2.1 BF16 & U-Net)',
    },
    {
      value: 'Live App',
      label: 'CineScope v2.3.4 (Web & Play Beta)',
      detail: '9-model Gemini AI gateway, VLM inbox & on-device For You RecSys',
    },
  ];

  private copyTimer?: ReturnType<typeof setTimeout>;

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
      this.markCopied();
    } catch {
      window.location.href = `mailto:${this.email}`;
    }
  }

  private markCopied(): void {
    this.emailCopied.set(true);
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
    }
    this.copyTimer = setTimeout(() => {
      this.emailCopied.set(false);
    }, 2200);
  }

  ngOnDestroy(): void {
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
    }
  }
}
