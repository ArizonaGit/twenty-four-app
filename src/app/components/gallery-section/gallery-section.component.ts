import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

interface GalleryItem {
  id: string;
  placeholder: string;
  description: string;
  imageUrls: string[]; // Cambiado a array para soportar múltiples imágenes
}

@Component({
  selector: 'app-gallery-section',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  template: `
    <div class="gallery-container">
      <div class="gallery-grid">
        <div class="gallery-item" *ngFor="let item of galleryItems; let i = index">
          <div class="image-container">
            <div class="image-grid">
              <ng-container *ngFor="let imageUrl of item.imageUrls">
                <img
                  [ngSrc]="imageUrl"
                  width="400"
                  height="225"
                  [alt]="item.description"
                  class="gallery-image"
                />
              </ng-container>
            </div>
          </div>
          <div class="item-description">
            <p class="description-text">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./gallery-section.component.scss']
})
export class GallerySectionComponent {
  galleryItems: GalleryItem[] = [
    {
      id: '1',
      placeholder: '99 Noches en el Bosque',
      description: 'Cuando jugamos 99 noches en el bosque y nos carreó un pibe que no me acuerdo quién era XD (nos raidearon al final y perdimos)',
      imageUrls: [
        'https://media.discordapp.net/attachments/1067914304759808130/1408963207565152337/RobloxScreenShot20250713_002425248.png?ex=68aba6bd&is=68aa553d&hm=db74c1765e0a507018464d0749996727c46e7a006e396aba698c50396c89e077&=&format=webp&quality=lossless&width=1040&height=587'
      ]
    },
    {
      id: '2',
      placeholder: 'Jugando Doors',
      description: 'Jugando Doors (me gusta arrodillarme ante ti y tomarte fotos jjj)',
      imageUrls: [
        'https://media.discordapp.net/attachments/1067914304759808130/1408963207929925783/RobloxScreenShot20250815_005224231.png?ex=68aba6be&is=68aa553e&hm=c627eac873866262df8cc6e399ebcef8b82c870142e294f5350d03ba0d7d757e&=&format=webp&quality=lossless&width=1040&height=587',
        'https://media.discordapp.net/attachments/1067914304759808130/1408963208391164056/Captura_de_pantalla_88.png?ex=68aba6be&is=68aa553e&hm=40129d009d9a7600e622f5fee5d00bf516b3a05e903ad673a543ab1944c25328&=&format=webp&quality=lossless&width=1040&height=587'
      ]
    },
    {
      id: '3',
      placeholder: 'Abrir el Cofre en el corazón de piedra...',
      description: 'Cuando decidí que la persona con la que realmente quiero abrir este cofre tan significativo, eras vos. Y no me arrepiento en absoluto de mi decisión...',
      imageUrls: [
        'https://media.discordapp.net/attachments/1067914304759808130/1408963208949141624/20250713170901.png?ex=68aba6be&is=68aa553e&hm=d728806d19efed94800fd409c46bc91d34a9b0c21f40a8003c7b382aa79f15e5&=&format=webp&quality=lossless&width=1040&height=587',
        'https://media.discordapp.net/attachments/1067914304759808130/1408963209335013506/20250713164410.png?ex=68aba6be&is=68aa553e&hm=df12fee03573976f4e224d3575e580ccfababd09ecd50bd404d9c568b5486777&=&format=webp&quality=lossless&width=1040&height=587',
        'https://media.discordapp.net/attachments/1067914304759808130/1408963209783672952/20250713164826.png?ex=68aba6be&is=68aa553e&hm=e1b26e8d1726162186643a44bd3e8fe0f4edbd7a752fe927a4b48c4ccdd22c54&=&format=webp&quality=lossless&width=1040&height=587'
      ]
    },
    {
      id: '4',
      placeholder: 'Formalizar Relación',
      description: '¿Te acuerdas de esto? (srry pero es la que más me gusta de todas las que saqué ese día XD) fue cuando me propusiste un 28/6/25 formalizar una relación conmigo... ajasjdkas y yo gustoso acepté, no solo eso, sino que saqué todo mi papeleo para ponernos serios y saber cómo íbamos a llevarla... porque sí, si estoy contigo no es por fanfarronear, es para hacer las cosas bien y en serio :)',
      imageUrls: [
        'https://media.discordapp.net/attachments/1067914304759808130/1408963210287124491/20250628032710.png?ex=68aba6be&is=68aa553e&hm=2dad6f9b6b0515a6a4e51c9c18aa0c79ef6208c8472539ac9806891c49e244d9&=&format=webp&quality=lossless&width=1040&height=587'
      ]
    },
    {
      id: '5',
      placeholder: 'Momentos en Genshin',
      description: 'Momentos muy bonitos que guardé contigo en Genshin... (en su gran mayoría, corazones que hay por todo el mundo abierto XD) y me encanta... de verdad estoy muy agradecido con usted por haberme escogido crear esos momentos conmigo... yo nunca le di importancia a esos detalles en el juego, hasta que llegaste tú, mi Nati :)',
      imageUrls: [
        'https://media.discordapp.net/attachments/1067914304759808130/1408963211067261058/20250815181217.png?ex=68aba6be&is=68aa553e&hm=b6c8b02eabd076f80825961ff340c0bc02a87ba2d4715da0321710d76f885dad&=&format=webp&quality=lossless&width=1040&height=587',
        'https://media.discordapp.net/attachments/1067914304759808130/1408963668573687959/20250815174440.png?ex=68aba72b&is=68aa55ab&hm=2cf79419ce4877cf9c1c374236dcec148d9e8c692c93c99ceef7a269766fdb3b&=&format=webp&quality=lossless&width=1040&height=587',
        'https://media.discordapp.net/attachments/1067914304759808130/1408963669202567239/20250815173753.png?ex=68aba72c&is=68aa55ac&hm=00902754450ffa520674c6d8dd2b373449d294f2377e368e5401782e81120beb&=&format=webp&quality=lossless&width=1040&height=587',
        'https://media.discordapp.net/attachments/1067914304759808130/1408963669760675861/20250815185816.png?ex=68aba72c&is=68aa55ac&hm=816113d7f04a8b7e140397c964c9526c2ddc0d2a851ae88b3c14a0f5b62a56df&=&format=webp&quality=lossless&width=1040&height=587',
        'https://media.discordapp.net/attachments/1067914304759808130/1408963670288891964/20250815191147.png?ex=68aba72c&is=68aa55ac&hm=7c9a837c625e86654abe6057c1b0c249d1c63b150c39ffd3fe507c05a740746c&=&format=webp&quality=lossless&width=1040&height=587'
      ]
    }
  ];
}