import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800"
      [class]="heightClass()"
      role="progressbar"
      [attr.aria-valuenow]="clamped()"
      aria-valuemin="0"
      aria-valuemax="100"
      [attr.aria-label]="ariaLabel()"
    >
      <div
        class="h-full rounded-full transition-all duration-500 ease-out"
        [class]="colorClass()"
        [style.width.%]="clamped()"
      ></div>
    </div>
  `,
})
export class ProgressBarComponent {
  readonly value = input<number>(0);
  readonly colorClass = input<string>('bg-teal-600 dark:bg-teal-500');
  readonly heightClass = input<string>('h-2');
  readonly ariaLabel = input<string>('Haladás');

  protected clamped(): number {
    return Math.max(0, Math.min(100, Math.round(this.value())));
  }
}
