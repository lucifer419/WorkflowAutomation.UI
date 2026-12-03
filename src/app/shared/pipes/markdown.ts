import { Pipe, PipeTransform } from '@angular/core';

// Chhota markdown renderer (koi library nahi): headings, lists, **bold**, *italic*, `code`.
// Pehle HTML escape hota hai, isliye answer ka raw HTML kabhi render nahi hota.
@Pipe({ name: 'markdown' })
export class MarkdownPipe implements PipeTransform {
  transform(text: string | null | undefined): string {
    const lines = escapeHtml(text ?? '').split(/\r?\n/);
    let html = '';
    let list: 'ul' | 'ol' | null = null;

    const closeList = () => {
      if (list) {
        html += `</${list}>`;
        list = null;
      }
    };
    const openList = (type: 'ul' | 'ol') => {
      if (list !== type) {
        closeList();
        html += `<${type}>`;
        list = type;
      }
    };

    for (const line of lines) {
      const heading = line.match(/^(#{1,6})\s+(.*)$/);
      const bullet = line.match(/^\s*[-*]\s+(.*)$/);
      const numbered = line.match(/^\s*\d+[.)]\s+(.*)$/);

      if (heading) {
        closeList();
        const level = Math.min(heading[1].length + 2, 6);
        html += `<h${level}>${inline(heading[2])}</h${level}>`;
      } else if (bullet) {
        openList('ul');
        html += `<li>${inline(bullet[1])}</li>`;
      } else if (numbered) {
        openList('ol');
        html += `<li>${inline(numbered[1])}</li>`;
      } else if (!line.trim()) {
        closeList();
      } else {
        closeList();
        html += `<p>${inline(line)}</p>`;
      }
    }
    closeList();
    return html;
  }
}

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function inline(s: string) {
  return s
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
}
