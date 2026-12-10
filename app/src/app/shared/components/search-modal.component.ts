import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { GlobalSearchResult, StudyEngineService } from '../../core/services/study-engine.service';
import { MODULE_MAP } from '../../data/modules.data';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-search-modal',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div
        class="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 backdrop-blur-xs p-4 pt-12 sm:pt-20"
        role="dialog"
        aria-modal="true"
        aria-label="Gyorskeresés a tananyagban"
        (click)="close()"
      >
        <div
          class="animate-pop w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
          (click)="$event.stopPropagation()"
        >
          <div class="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3.5">
            <app-icon name="search" sizeClass="w-5 h-5 text-slate-400 shrink-0" />
            <input
              #searchInput
              type="search"
              [value]="query()"
              (input)="onInput($event)"
              placeholder="Keress fogalmakra, latin szavakra, kérdésekre (pl. szuperkompenzáció, Cranium)..."
              class="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
              aria-label="Keresőkifejezés"
            />
            <button
              type="button"
              (click)="close()"
              class="rounded-lg border border-slate-200 dark:border-slate-700 px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Esc
            </button>
          </div>

          <div class="max-h-[60vh] overflow-y-auto p-2">
            @if (query().trim().length < 2) {
              <div class="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                Írj be legalább 2 karaktert a kereséshez. Kereshetsz mind az 5 modul fejezetei, 309
                zsebkártya és 118 latin kifejezés között.
              </div>
            } @else if (results().length === 0) {
              <div class="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                Nincs találat erre: <strong class="text-slate-700 dark:text-slate-200">„{{ query() }}”</strong>
              </div>
            } @else {
              <div class="space-y-1">
                @for (item of results(); track item.type + '-' + item.id) {
                  <button
                    type="button"
                    (click)="selectResult(item)"
                    class="w-full text-left rounded-xl px-3.5 py-3 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition flex items-start justify-between gap-3"
                  >
                    <div class="min-w-0">
                      <div class="flex flex-wrap items-center gap-2">
                        <span
                          class="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold"
                          [class]="badgeFor(item)"
                        >
                          {{ item.subtitle }}
                        </span>
                        <span class="text-[11px] text-slate-500 dark:text-slate-400">
                          {{ moduleShortTitle(item.subjectId) }}
                        </span>
                      </div>
                      <p
                        class="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100 truncate"
                        [class.italic]="item.type === 'latin'"
                      >
                        {{ item.title }}
                      </p>
                      <p class="mt-0.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                        {{ item.snippet }}
                      </p>
                    </div>
                    <app-icon name="chevron-right" sizeClass="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                  </button>
                }
              </div>
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class SearchModalComponent {
  private readonly engine = inject(StudyEngineService);
  private readonly router = inject(Router);

  readonly open = input<boolean>(false);
  readonly closed = output<void>();

  protected readonly query = signal('');
  protected readonly results = computed(() => this.engine.searchAll(this.query()));
  private readonly inputRef = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  constructor() {
    effect(() => {
      if (this.open()) {
        setTimeout(() => this.inputRef()?.nativeElement.focus(), 20);
      } else {
        this.query.set('');
      }
    });
  }

  @HostListener('window:keydown.escape')
  onEsc(): void {
    if (this.open()) this.close();
  }

  protected onInput(ev: Event): void {
    this.query.set((ev.target as HTMLInputElement).value);
  }

  protected close(): void {
    this.closed.emit();
  }

  protected selectResult(item: GlobalSearchResult): void {
    this.close();
    void this.router.navigate(item.route, { queryParams: item.queryParams });
  }

  protected moduleShortTitle(id: GlobalSearchResult['subjectId']): string {
    return MODULE_MAP[id]?.shortTitle ?? id;
  }

  protected badgeFor(item: GlobalSearchResult): string {
    if (item.type === 'latin') {
      return 'bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-300';
    }
    if (item.type === 'chapter') {
      return 'bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-300';
    }
    return 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300';
  }
}
