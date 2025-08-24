import { Component, Input, OnInit } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-section-block',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  template: `
    <div class="section-block" [ngClass]="{ 'alternate': isAlternate }">
      <div class="section-content">
        <div class="text-content">
          <div class="icon-title">
            <i [class]="icon" [ngClass]="'color-' + color"></i>
            <h2>{{ title }}</h2>
          </div>
          <p class="section-text">{{ text }}</p>
        </div>
        
        <div class="image-content">
          <div class="img-container">
            <ng-container *ngIf="imageUrls && imageUrls.length > 0; else placeholder">
              <div class="image-grid">
                <ng-container *ngFor="let url of imageUrls">
                  <ng-container *ngIf="isBase64(url); else optimizedImage">
                    <img [src]="url" width="400" height="300" [alt]="imgPlaceholder" class="section-image">
                  </ng-container>
                  <ng-template #optimizedImage>
                    <img [ngSrc]="url" width="400" height="300" [alt]="imgPlaceholder" class="section-image">
                  </ng-template>
                </ng-container>
              </div>
            </ng-container>
            <ng-template #placeholder>
              <div class="img-placeholder">
                <div class="placeholder-content">
                  <i class="fas fa-image"></i>
                  <span>{{ imgPlaceholder }}</span>
                  <button class="add-image-btn" (click)="triggerFileInput()">
                    <i class="fas fa-plus"></i>
                    Agregar imagen
                  </button>
                </div>
              </div>
            </ng-template>
            <input 
              type="file" 
              accept="image/*" 
              (change)="handleImageUpload($event)" 
              class="file-input" 
              [id]="'file-input-' + sectionId" 
              hidden>
          </div>
        </div>
      </div>
      
      <div class="timeline-marker" [ngClass]="'color-' + color">
        <i [class]="icon"></i>
      </div>
    </div>
  `,
  styleUrls: ['./section-block.component.scss']
})
export class SectionBlockComponent implements OnInit {
  @Input() icon: string = 'fas fa-star';
  @Input() color: 'teal' | 'amber' = 'teal';
  @Input() title: string = '';
  @Input() text: string = '';
  @Input() imgPlaceholder: string = 'Imagen';
  @Input() isAlternate: boolean = false;
  @Input() sectionId: string = '';
  @Input() imageUrls: string[] = []; // Cambiado a array

  triggerFileInput() {
    const fileInput = document.querySelector(`#file-input-${this.sectionId}`) as HTMLInputElement;
    fileInput?.click();
  }

  handleImageUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.imageUrls = [reader.result as string]; // Reemplaza todas las imágenes con la nueva
        this.saveImageData();
      };
      reader.readAsDataURL(file);
    }
  }

  isBase64(url: string): boolean {
    return url.startsWith('data:image');
  }

  private saveImageData() {
    const sectionData = JSON.parse(localStorage.getItem('sectionImages') || '{}');
    sectionData[this.sectionId] = this.imageUrls;
    localStorage.setItem('sectionImages', JSON.stringify(sectionData));
  }

  ngOnInit() {
    const sectionData = JSON.parse(localStorage.getItem('sectionImages') || '{}');
    this.imageUrls = sectionData[this.sectionId] || this.imageUrls;
  }
}