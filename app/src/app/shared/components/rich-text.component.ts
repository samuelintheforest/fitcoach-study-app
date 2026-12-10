import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { LatinTerm } from '../../core/models/study.models';
import { LATIN_TERMS } from '../../data/curriculum.data';

interface TextSegment {
  type: 'text' | 'bold' | 'latin';
  text: string;
  bold?: boolean;
  term?: LatinTerm;
}

// Precompile sorted Latin matchers (longest first so multi-word terms win over short substrings)
const SORTED_LATIN_TERMS = [...LATIN_TERMS].sort((a, b) => b.latin.length - a.latin.length);

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const LATIN_LOOKUP_MAP = new Map<string, LatinTerm>();
for (const t of SORTED_LATIN_TERMS) {
  LATIN_LOOKUP_MAP.set(t.latin.toLowerCase(), t);
  if (t.latin.includes(' – ')) {
    const parts = t.latin.split(' – ').map((p) => p.trim());
    for (const part of parts) {
      if (part.length >= 5 && !LATIN_LOOKUP_MAP.has(part.toLowerCase())) {
        LATIN_LOOKUP_MAP.set(part.toLowerCase(), t);
      }
    }
  }
  const parenIdx = t.latin.indexOf('(');
  if (parenIdx > 0) {
    const base = t.latin.slice(0, parenIdx).trim();
    if (base.length >= 5 && !LATIN_LOOKUP_MAP.has(base.toLowerCase())) {
      LATIN_LOOKUP_MAP.set(base.toLowerCase(), t);
    }
  }
}

const MATCH_KEYS = [...LATIN_LOOKUP_MAP.keys()].sort((a, b) => b.length - a.length);
// Use Unicode letter property \p{L} so Hungarian ő/ű/Ő/Ű are respected as word characters
const LATIN_REGEX = new RegExp(
  `(?<!\\p{L})(${MATCH_KEYS.map(escapeRegex).join('|')})(?!\\p{L})`,
  'giu',
);

function parseSegments(raw: string, enableLatinLinks: boolean): TextSegment[] {
  const result: TextSegment[] = [];
  const boldParts = raw.split(/(\*\*[^*]+\*\*)/g);

  for (const part of boldParts) {
    if (!part) continue;
    const isBold = part.startsWith('**') && part.endsWith('**') && part.length > 4;
    const content = isBold ? part.slice(2, -2) : part;

    if (!enableLatinLinks) {
      result.push({ type: isBold ? 'bold' : 'text', text: content });
      continue;
    }

    let lastIdx = 0;
    LATIN_REGEX.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = LATIN_REGEX.exec(content)) !== null) {
      if (m.index > lastIdx) {
        result.push({
          type: isBold ? 'bold' : 'text',
          text: content.slice(lastIdx, m.index),
        });
      }
      const matchedText = m[0];
      const term = LATIN_LOOKUP_MAP.get(matchedText.toLowerCase());
      if (term) {
        result.push({ type: 'latin', text: matchedText, bold: isBold, term });
      } else {
        result.push({ type: isBold ? 'bold' : 'text', text: matchedText });
      }
      lastIdx = m.index + matchedText.length;
    }

    if (lastIdx < content.length) {
      result.push({
        type: isBold ? 'bold' : 'text',
        text: content.slice(lastIdx),
      });
    }
  }

  return result;
}

@Component({
  selector: 'app-rich-text',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@for (seg of segments(); track $index) {@switch (seg.type) {@case ('bold') {<strong class="font-semibold text-slate-900 dark:text-white">{{ seg.text }}</strong>}@case ('latin') {<button type="button" class="latin-inline-btn inline text-left" [class.font-semibold]="seg.bold" (click)="onTermClick($event, seg.term!)" [attr.title]="seg.term!.latin + ' = ' + seg.term!.hungarian">{{ seg.text }}</button>}@default {<span>{{ seg.text }}</span>}}}`,
})
export class RichTextComponent {
  readonly text = input.required<string>();
  readonly enableLatinLinks = input<boolean>(true);
  readonly latinSelect = output<LatinTerm>();

  protected readonly segments = computed(() =>
    parseSegments(this.text(), this.enableLatinLinks()),
  );

  protected onTermClick(event: Event, term: LatinTerm): void {
    event.stopPropagation();
    this.latinSelect.emit(term);
  }
}
