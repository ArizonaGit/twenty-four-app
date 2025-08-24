import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface IconItem {
  icon: string;
  label: string;
  isActive: boolean;
}

@Component({
  selector: 'app-icon-grid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="icon-grid">
      <div 
        class="icon-item" 
        *ngFor="let item of icons; let i = index"
        [ngClass]="{ 'active': item.isActive }"
        (click)="toggleIcon(i)">
        <i [class]="item.icon"></i>
        <span class="icon-label">{{ item.label }}</span>
      </div>
    </div>
  `,
  styleUrls: ['./icon-grid.component.scss']
})
export class IconGridComponent implements OnInit {
  icons: IconItem[] = [
    { icon: 'fas fa-gamepad', label: 'Genshin Impact', isActive: true },
    { icon: 'fas fa-cube', label: 'Minecraft', isActive: true },
    { icon: 'fas fa-cat', label: 'Gatitos', isActive: true },
    { icon: 'fas fa-seedling', label: 'Lirios', isActive: true },
    { icon: 'fas fa-gem', label: 'Amatistas', isActive: true },
    { icon: 'fas fa-list-music', label: 'Cajitas Musicales', isActive: true },
    { icon: 'fas fa-tv', label: 'Caricaturas', isActive: true },
    { icon: 'fas fa-ice-cream', label: 'Dulces', isActive: true },
    { icon: 'fas fa-heart', label: 'Fontali', isActive: true }
  ];

  ngOnInit() {
    this.loadActiveIcons();
  }

  toggleIcon(index: number) {
    this.icons[index].isActive = !this.icons[index].isActive;
    this.saveActiveIcons();
  }

  private saveActiveIcons() {
    const activeIcons = this.icons.map(icon => ({
      icon: icon.icon,
      label: icon.label,
      isActive: icon.isActive
    }));
    localStorage.setItem('activeIcons', JSON.stringify(activeIcons));
  }

  private loadActiveIcons() {
    const saved = localStorage.getItem('activeIcons');
    if (saved) {
      const activeIcons = JSON.parse(saved);
      this.icons = activeIcons;
    }
  }
}