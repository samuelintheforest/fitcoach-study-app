import { ChangeDetectionStrategy, Component, HostListener, input, output } from '@angular/core';
import { LatinTerm } from '../../core/models/study.models';
import { ANATOMICAL_REGION_LABELS, LATIN_CATEGORY_LABELS } from '../../data/curriculum.data';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-latin-tooltip',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (term(); as t) {
      <div
        class="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-xs p-3 sm:p-4"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="t.latin + ' szótári magyarázat'"
        (click)="closed.emit()"
      >
        <div
          class="animate-pop w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
          (click)="$event.stopPropagation()"
        >
          <div
            class="flex items-start justify-between gap-3 bg-gradient-to-r from-sky-900 to-teal-700 px-5 py-4 text-white"
          >
            <div>
              <span
                class="inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-teal-100"
              >
                {{ categoryLabel(t.category) }} · {{ regionLabel(t.region) }}
              </span>
              <h3 class="mt-1.5 text-xl font-bold italic tracking-tight">{{ t.latin }}</h3>
              <p class="text-sm font-medium text-sky-100">{{ t.hungarian }}</p>
            </div>
            <button
              type="button"
              (click)="closed.emit()"
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
              aria-label="Bezárás"
            >
              <app-icon name="x" sizeClass="w-5 h-5" />
            </button>
          </div>

          <div class="p-5 space-y-4">
            <div>
              <div class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Funkció és jegyzetbeli kontextus
              </div>
              <p class="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {{ t.functionDesc }}
              </p>
            </div>

            @if (t.origin || t.insertion) {
              <div
                class="grid grid-cols-1 gap-2.5 rounded-xl border border-teal-200/80 dark:border-teal-900/70 bg-teal-50/70 dark:bg-teal-950/40 p-3.5 text-sm"
              >
                @if (t.origin) {
                  <div>
                    <span class="font-semibold text-teal-800 dark:text-teal-300">Eredés (E): </span>
                    <span class="text-slate-700 dark:text-slate-200">{{ t.origin }}</span>
                  </div>
                }
                @if (t.insertion) {
                  <div>
                    <span class="font-semibold text-teal-800 dark:text-teal-300">Tapadás (T): </span>
                    <span class="text-slate-700 dark:text-slate-200">{{ t.insertion }}</span>
                  </div>
                }
              </div>
            }

            <div class="flex items-center justify-between pt-1 text-xs text-slate-500 dark:text-slate-400">
              <span>
                Nehézség:
                <strong class="text-slate-700 dark:text-slate-200">
                  {{ t.difficulty === 1 ? 'Alap' : t.difficulty === 2 ? 'Közepes' : 'Vizsga' }}
                </strong>
              </span>
              <button
                type="button"
                (click)="closed.emit()"
                class="rounded-lg bg-sky-800 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-900 transition"
              >
                Értem
              </button>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class LatinTooltipComponent {
  readonly term = input<LatinTerm | null>(null);
  readonly closed = output<void>();

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.term()) {
      this.closed.emit();
    }
  }

  protected categoryLabel(cat: LatinTerm['category']): string {
    return LATIN_CATEGORY_LABELS[cat];
  }

  protected regionLabel(region: LatinTerm['region']): string {
    return ANATOMICAL_REGION_LABELS[region];
  }
}
