import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionBlockComponent } from '../section-block/section-block.component';
import { IconGridComponent } from '../icon-grid/icon-grid.component';
import { GallerySectionComponent } from '../gallery-section/gallery-section.component';
import { MessageEditorComponent } from '../message-editor/message-editor.component';

interface SectionData {
  id: string;
  icon: string;
  color: 'teal' | 'amber';
  title: string;
  text: string;
  imgPlaceholder: string;
  imageUrls: string[]; 
  isAlternate: boolean;
}

@Component({
  selector: 'app-carta-layout',
  standalone: true,
  imports: [
    CommonModule, 
    SectionBlockComponent, 
    IconGridComponent, 
    GallerySectionComponent,
    MessageEditorComponent
  ],
  template: `
    <div class="carta-container">
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-content">
          <div class="hero-header">
            <h1 class="hero-title">Para ti, mi Nati</h1>
            <h2 class="hero-subtitle">Mi constelación...</h2>
          </div>
          <div class="hero-intro">
            <p class="hero-dedication"><span class="dedication-text">Mi postre, mi Nati, mi Natali Gutiérrez Contreras,</span></p>
            <p class="hero-text">
              Aquí estoy, <em>tu Just, tu Alessandro del Piero Ramos</em>, sentado con el corazón en las manos, 
              tejiendo palabras que no son solo letras, sino <strong>pedazos de mi alma</strong> que quiero entregarte. 
              Esta no es una carta común, mi amor; es un <strong>viaje estelar</strong>, un mapa de lo que somos, 
              de lo que has sido para mí en estos dos meses que parecen dos eternidades.
            </p>
            <p class="hero-date">
              Es <strong>24 de agosto de 2025</strong>, y mañana comienzan tus clases, esa tormenta que sé que te pesa mucho... 
              Pero antes de que el mundo gire más rápido, déjame <em>detener el tiempo</em> para vos, para envolverte en un 
              abrazo psicologico que te recuerde que <strong>no estás sola</strong>, que nunca lo estarás.
            </p>
          </div>
          <div class="timeline-start"></div>
        </div>
      </section>

      <!-- Timeline -->
      <div class="timeline-container">
        <div class="timeline-line"></div>
        
        <!-- Message Editor -->
        <div class="timeline-section">
          <app-message-editor></app-message-editor>
        </div>

        <!-- Section Blocks -->
        <div class="timeline-section" *ngFor="let section of sections; let i = index">
          <app-section-block
            [icon]="section.icon"
            [color]="section.color"
            [title]="section.title"
            [text]="section.text"
            [imgPlaceholder]="section.imgPlaceholder"
            [imageUrls]="section.imageUrls"
            [isAlternate]="section.isAlternate"
            [sectionId]="section.id">
          </app-section-block>
        </div>

        <!-- Icon Grid Section -->
        <div class="timeline-section icon-section">
          <h2 class="section-title">
            <i class="fas fa-heart"></i>
            Nuestros Gustos & Guiños
          </h2>
          <app-icon-grid></app-icon-grid>
        </div>

        <!-- Gallery Section -->
        <div class="timeline-section">
          <h2 class="section-title">
            <i class="fas fa-images"></i>
            Galería de Nuestros Momentos
          </h2>
          <app-gallery-section></app-gallery-section>
        </div>

        <!-- Final Section -->
        <div class="timeline-section final-section">
          <div class="final-content">
            <h2 class="final-title">Fontali (en serio, me gustan los apodos del otro día XD) para Siempre</h2>
            <p class="final-text">
              Esta carta es mi <strong>promesa eterna</strong>, mi refugio para vos, mi manera de gritarle al universo (aunque este mal de la garganta ahora mismo...) 
              que mi amor por vos es más fuerte que cualquier tempestad. Nuestro amor es una 
              base en Minecraft que ningún creeper puede destruir, un cielo donde las estrellas llevan tu nombre...
            </p>
            <div class="final-signature">
              <p class="signature-text">Con todo mi ser, amor y devoción...</p>
              <p class="signature-name"><strong>Tu Andromeda...</strong></p>
            </div>
            <div class="timeline-end"></div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./carta-layout.component.scss']
})
export class CartaLayoutComponent implements OnInit {
  sections: SectionData[] = [
    {
      id: 'primer-recuerdo',
      icon: 'fas fa-star',
      color: 'amber',
      title: 'Primer Recuerdo',
      text: 'Un momento que no olvido, porque ahí empezó algo distinto. Los pequeños detalles que se vuelven eternos cuando los guardamos con cariño. Cuando dejé plantada a Lulu una hora, inventándole que se unió un "gringo" a mi mundo, cuando simplemente pude haber rechazado esa solicitud de unirse a mi mundo... le acepté y fue la mejor decisión que pude haber tomado.',
      imgPlaceholder: 'Primer momento especial',
      imageUrls: ['https://media.discordapp.net/attachments/1067914304759808130/1408956884525776998/20250520005545.png?ex=68aba0da&is=68aa4f5a&hm=83fc4b7d8d85a44ca9ad37ed40e64db44f90ed91086898b5e5b925cfd706fb98&=&format=webp&quality=lossless&width=1040&height=587'],
      isAlternate: false
    },
    {
      id: 'conexion',
      icon: 'fas fa-link',
      color: 'amber',
      title: 'Conexión',
      text: 'El momento en que todo encajó. Cuando las palabras sobran y solo importa estar ahí, compartiendo el mismo espacio y tiempo. Donde tú misma confesaste que... a partir de ese detalle, empezó ese cariño tuyo hacia mí...',
      imgPlaceholder: 'Momento de conexión',
      imageUrls: ['https://media.discordapp.net/attachments/1067914304759808130/1408958537463369861/IMG-20250524-WA0002.jpg?ex=68aba264&is=68aa50e4&hm=a9eedf15fb1469c926178c5824962f1305f9299fc04f3b9760b13afb56044228&=&format=webp&width=582&height=670'],
      isAlternate: false
    },
    {
      id: 'crecimiento',
      icon: 'fas fa-seedling',
      color: 'teal',
      title: 'Crecimiento',
      text: 'De esa niña con sueños grandes a la mujer fuerte y brillante que sos hoy, mi Nati. Cada paso que diste, cada desafío que enfrentaste, me llena de orgullo y amor. Sos como un lirio que creció en el desierto, hermoso y resiliente, y estoy agradecido de estar a tu lado viendo cómo florecés.',
      imgPlaceholder: 'Tu viaje de crecimiento',
      imageUrls: [
        'https://media.discordapp.net/attachments/1374967090745970748/1393763290609487973/IMG-20250711-WA0096.jpg?ex=68abb9b7&is=68aa6837&hm=291015bde27453c501ca5bb4d5549809fdaae9c556ef4e3c0ca51388d53b4500&=&format=webp&width=509&height=670',
        'https://media.discordapp.net/attachments/1374967090745970748/1401400981392068618/Imagen_de_WhatsApp_2025-08-02_a_las_23.48.52_aeabb128.jpg?ex=68ab2a9e&is=68a9d91e&hm=295f306ba36e16943ea4793fb2ce5b0a07ac9ac577d007971902a31283dff976&=&format=webp&width=410&height=670'
      ],
      isAlternate: true
    }
  ];

  ngOnInit() {
    this.observeElements();
  }

  private observeElements() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    setTimeout(() => {
      document.querySelectorAll('.timeline-section').forEach(el => {
        observer.observe(el);
      });
    }, 100);
  }
}