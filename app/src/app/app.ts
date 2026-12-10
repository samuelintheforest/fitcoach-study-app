import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PwaUpdateService } from './core/services/pwa-update.service';
import { StudyEngineService } from './core/services/study-engine.service';
import { ThemeService } from './core/services/theme.service';
import { IconComponent, IconName } from './shared/components/icon.component';
import { ProgressBarComponent } from './shared/components/progress-bar.component';
import { SearchModalComponent } from './shared/components/search-modal.component';

interface NavItem {
  label: string;
  route: string;
  icon: IconName;
  exact?: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    IconComponent,
    ProgressBarComponent,
    SearchModalComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class App {
  protected readonly theme = inject(ThemeService);
  protected readonly engine = inject(StudyEngineService);
  protected readonly pwa = inject(PwaUpdateService);

  protected readonly searchOpen = signal(false);

  protected readonly navItems: NavItem[] = [
    { label: 'Ma', route: '/', icon: 'home', exact: true },
    { label: 'Tananyag', route: '/library', icon: 'book' },
    { label: 'Kártyák', route: '/flashcards', icon: 'layers' },
    { label: 'Latin Játék', route: '/latin-game', icon: 'sparkles' },
    { label: 'Profil', route: '/stats', icon: 'chart' },
  ];

  protected readonly desktopNavItems: NavItem[] = [
    { label: 'Ma', route: '/', icon: 'home', exact: true },
    { label: 'Tananyag', route: '/library', icon: 'book' },
    { label: 'Kártyák', route: '/flashcards', icon: 'layers' },
    { label: 'Latin Játék', route: '/latin-game', icon: 'sparkles' },
    { label: 'Anatomia 3D', route: '/anatomia-3d', icon: 'bone' },
    { label: 'Profil', route: '/stats', icon: 'chart' },
  ];

  @HostListener('window:keydown', ['$event'])
  handleGlobalKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.searchOpen.update((v) => !v);
    }
  }
}
