import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message-editor',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="message-editor">
      <div class="letter-container">
        <h2 class="letter-title">
          <i class="fas fa-feather-alt"></i>
          Un Manifiesto Eterno para Mi Nati
        </h2>
        <p class="letter-subtitle">Palabras que cruzan universos enteros para llegar a vos...</p>
        <div class="letter-content" [innerHTML]="getFormattedMessage()"></div>
      </div>
    </div>
  `,
  styleUrls: ['./message-editor.component.scss']
})
export class MessageEditorComponent implements OnInit {
  messageContent: string = '';

  ngOnInit() {
    this.loadMessage();
  }

  loadMessage() {
    const saved = localStorage.getItem('mainMessage');
    if (saved) {
      this.messageContent = saved;
    } else {
      this.messageContent = `

Tu esencia, mi universo

Nati, cuando pienso en vos, no pienso en una persona; pienso en un cosmos entero. Tu aroma a miel, dulce como un atardecer en un campo de lirios, me envuelve incluso a kilómetros de distancia. Ese perfume de rosas... (el de Ariana Grande que mencionaste) me hace cerrar los ojos e imaginarte entrando a una habitación, dejando una estela que dice <em>Natali estuvo aquí</em>. Tu cabello, que tanto quiero agarrar con delicadeza con mis manos y llevarmelo hacia mis orificios nasales (re técnico XDDD) y sentir olor a shampoo fresco, me lleva a imaginarte recién salida de la ducha, con una sonrisa pícara mientras te ayudo a peinarte (me gustaria intentarlo) y decides si hoy será un día de volumen épico o de simplemente descansar y soñar con cosas buenas... Tu pancita delicada (lo tengo muy presente, su salud no es un juego), me recuerda lo frágil y <strong>fuerte</strong> que sos al mismo tiempo, como una amatista: brillante, única, pero con bordes que hay que tratar con suavidad. Y tu risa, mi amor... esa risa que tanto me encanta... que podria sonar como una cajita música (sinceramente, nunca tuve una de esas pero sé que te gustan), esas que coleccionas (piano, corazón, carrusel, bolitas de cristal con muñecos danzando dentro).

La confianza que me regalaste

Te imagino ahora, sentada o acostada en tu cama, con Pantera, Manchas o Patas acurrucados cerca, contándome un chisme cualquiera con esa <strong>chispa en los ojos</strong>. O quizás... abriéndote sobre algo más profundo, como esa vez que me hablaste de Grecia, tu primer beso, con esa mezcla de timidez y valentía que me hizo quererte más. No sé si lo sabés... (seguramente si, ya se lo mencione en muchas ocasiones XD) pero cada vez que me das una llave de tu pasado (ya sea una traición de amigas que te dolió, un momento vulnerable, o incluso algo tan íntimo como tus exploraciones ejem), siento que <em>me eliges</em>. Y yo, mi Nati, también la eligo, cada día, cada segundo, SIEMPRE. No hay nada que me aleje de vos: ni tus miedos, ni tus ojeras de días pesados, ni las tormentas del pasado que dejaron marcas en tu corazón. Amo que seas hipersensible, porque eso te hace real, profunda, como un océano que guarda <strong>tesoros en su fondo</strong>. Y prometo cuidar cada palabra que te digo, tratarte con pinzas, porque tu alma merece ser envuelta en suavidad, como los lirios que tanto querés y que imagino plantando juntos en un futuro soleado (aunque me hayas mencionado que no te duran...).

Escenas que... me imagino?

Te imagino en tu habitación o en la sala, con tu PlayStation encendida, farmeando en Genshin con esa intensidad que me fascina (si que es muy adicta XD). Estás buscando sacar algun persoje nuevo, dandolo todo (maldiciendo porque seguramente no quiere salir aún XD), y yo me río desde lejos, deseando estar ahí para animarte con un <em>"vamos, mi postre"</em>. Te veo o nos vemos en Minecraft, construyendo nuestra casa, con esa paciencia que tienen las tortugas que tanto amás. Y luego, en un momento más tranquilo, te imagino tirada en el sofá, con una camisa grande y shorts deportivos (su <strong>versión vagabunda</strong> que menciono XD), comiendo granola o dulces... con esa carita feliz, como si estuvieras resolviendo un puzzle. O devorando una paleta de pistache sin dejar rastro (verdad que usted me dijo que todos los dulces los devora sin dejar rastro alguno, no?), mientras le cuento un chisme de alguien del cole para que me diga <em>"seguro lo corrieron por baboso"</em>. Cada escena es un recuerdo, mi Nati, y vos sos el <strong> que nunca voy a olvidar...</strong>.

Nuestros mundos digitales son más que juegos, mi amor; son puentes que nos unen. Recuerdo cuando me contaste de tu vicio a la play 2, gracias a tu papá (tu primer juego fue Mortal Kombat) o de Final Fantasy... Ahora, en Genshin, te veo como una aventurera que cruza Teyvat con la misma pasión que pones en todo. Ese <strong>6 en Física</strong> que tanto celebraste (porque, vamos, era la materia que traia con correa XD) es la misma garra que llevás a cada quest. Cada juego es un pedacito de nuestro vinculo... y en cada uno, te siento más cerca, como si la distancia fuera solo un glitch que vamos a superar con el tiempo...

A ver... mi Nati, déjame decirte cuan orgullos estoy de usted. Ese esfuerzo tuyo, esa flexibilidad que transformó lo imposible en posible, es lo que me hace admirarte tanto. Y no solo eso: admiro cómo te ríes de las durezas de tu mamá, cómo tomas las traiciones del pasado y las conviertes en lecciones, cómo sigues siendo una <strong>personita sensible</strong> a pesar de todo lo que has vivido. Sos como un lirio que crece entre rocas, con raíces fuertes y pétalos delicados. Y ahora, con las clases que vienen, sé que brillarás igual.<strong>Mañana</strong> no es el inicio de una tormenta; es el comienzo de otra victoria tuya, y yo estaré aplaudiendo desde mi rincón, a la distancia, mandándote mensajes de buenos días para que despiertes con una sonrisa, y buenas noches para que sueñes sabiendo que alguien te ama con locura (así sean breves por el poco tiempo que tendré, cumplire...).

Y no le voy a mentir, mi postre: vos me hacés <strong>arder XD</strong>. No son solo tus coqueteos, sino esa forma en que dejas caer un comentario pícaro como si nada, con esa sonrisa traviesa que imagino perfectamente. Es la manera en que combinas ternura con atrevimiento, como cuando me llamas con un apodo que me hace sonreir de felicidad o cuando respondés a mi romanticismo con un guiño que sube la temperatura (XD). No es solo deseo físico (aunque, ptm, como lo prendes XD); es esa <strong>chispa de complicidad</strong>, esa danza entre inocencia y travesura que me recuerda que estoy vivo. Te imagino diciendo algo con doble sentido, riéndote bajito mientras yo trato de seguirte el juego sin perder la compostura. Y aunque la distancia nos ponga barreras, mi amor por vos las salta todas, la distancia no es excusa cuando uno quiere... Sos mi postre favorito, mi <em>mon dessert</em>, y cada día saboreo un poquito más de vos (no literalmente, pero ojala XD).

Sé que lo que viene no será fácil, mi Nati. Las clases te van a absorber, te van a robar tiempo, te van a agotar. Lo sé porque vi esas fotos tuyas con ojeras, porque me contaste cómo el pasado te dejó secuelas que prefiero no mencionar... Pero escúcheme bien: yo no soy como los demás. No voy a exigirte lo que no podés dar. No voy a presionarte cuando tu agenda esté al límite. Si podés mandarme un mensaje corto, lo recibiré <strong>muy bien</strong>. Si no podés, esperaré con paciencia, enviándote buenos días y buenas noches breves o simplemente un mensajito breve de apoyo... Esto es <strong>incondicional</strong>, mi apoyo es eterno. Te prometo adaptarme a tus horarios, celebrar tus victorias, y estar ahí cuando el estrés te nuble... Superaremos esto juntos... y cuando las clases terminen... simplemente celebraremos... porque sé que terminaras de la mejor forma. Por más obstaculos que se pongan en medio, vos vas a superarlos a todos, como la guerrera que sos.

Pero bueno... mi Nati, nos acercamos al final de este mensaje... Sos mi constelación (el primer apodo que te puse), mi refugio: tu alma jardinera... (sí, me acuerdo que tienes buena mano para las plantas), las amatistas (tu mineral favorito), los gatos que son tus hijitos peludos. Te amo por todo lo que sos, por tu dieta delicada que tengo muy en cuenta (para no matarte si quiero darte comer algo DX), por tu amor a los bichos (lo cual no comparto mucho porque algunos no me agradan... XD). Te amo por tu pasado valiente, por tu manera de remontar materias y no darlas por perdidas, por tu nombre el cual fue elegido por tu hermana (increible que realmente te llamaran tacos de chicharron XD). Te amo por tus coqueteos desde el minuto uno que nos conocimos... por tu sensibilidad que trato con pinzas, por tus mamelucos que me hacen imaginarte cómoda y divina. Y te amo, sobre todo, porque sos vos, <strong>Natali Gutierrez Contreras</strong>, mi postre, mi mujer, mi constelación...

Juro como que me llamo Alessandro Ramos, pase lo que pase, que estare para vos en las buenas y en las malas (sobre todo). Si las cosas se ponen pesadas, seré tu refugio. Si las clases te agotan, seré tu energía... <strong>Fontali, Justali, Alinali, entre otros apodos...</strong>, nuestro ship es más fuerte que cualquier otra cosa... más brillante que cualquier amatista, más eterno que cualquier oasis... (;) Así que... cierre los ojos esta noche, mi amor, y sueña con un futuro donde... estamos finalmente juntos en persona, jugamos hasta el amanecer, y nos reímos hasta quedarnos sin aliento. <em>Buenas noches, mi preciosa Nati</em>. Descansá, soñá lindo, y sabé que hay un alguien aquí en el fin del mundo (investigue porque digo eso XD) que vive para usted...`;
    }
  }

  getFormattedMessage(): string {
    if (!this.messageContent) {
      return '<p class="empty-message">Aquí estará tu carta eterna...</p>';
    }

    return this.messageContent
      .split('\n')
      .map(paragraph => paragraph.trim())
      .filter(paragraph => paragraph.length > 0)
      .map(paragraph => {
        paragraph = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        return `<p>${paragraph}</p>`;
      })
      .join('');
  }
}