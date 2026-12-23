import { Component } from '@angular/core';

@Component({
  selector: 'app-home-motivation',
  standalone: true,
  template: `
    <section id="motivation" class="vl-section">
      <div class="vl-wrap">
        <article class="motivation">
          <span class="vl-kicker">Motivation</span>
          <h2 class="vl-h2">Warum mir Vereinsarbeit am Herzen liegt</h2>
          <p>
            Ich lebe seit meiner Geburt mit Phenylketonurie, kurz PKU. Das ist eine seltene
            Stoffwechselerkrankung, die man mir nicht ansieht, die meinen Alltag aber oft
            kompliziert macht. Viele Menschen haben noch nie davon gehört, und auch Ärzte kennen sie
            oft kaum.
          </p>
          <p>
            Umso wichtiger war für mich die Gemeinschaft im Verein. Bei den Treffen habe ich andere
            Kinder und Erwachsene kennengelernt, die genau wussten, wie sich das anfühlt. Wir hatten
            eine schöne Zeit, und daraus sind Freundschaften fürs Leben entstanden. Dazu kamen
            Vorträge von Ärzten und Menschen, die ich fragen konnte, wenn ich unsicher war.
          </p>
          <p>
            Ich weiß also aus eigener Erfahrung, was ein guter Verein bewirken kann. Und ich weiß,
            dass dahinter meist Menschen stehen, die das in ihrer Freizeit tun.
          </p>
          <p class="motivation__closing">
            Deshalb unterstütze ich euch mit meiner Arbeit. Eure Website und eure Technik sollen
            euch Zeit sparen, damit mehr davon für die Menschen bleibt, die euren Verein brauchen.
          </p>
        </article>
      </div>
    </section>
  `,
  styles: `
    .motivation {
      display: flex;
      max-width: 900px;
      flex-direction: column;
      align-items: flex-start;
      gap: 20px;
      margin-inline: auto;
      border: 1px solid var(--border);
      border-radius: 24px;
      background: var(--surface);
      padding: clamp(20px, 5vw, 64px);
      box-shadow: 0 24px 50px var(--shadow);
    }

    .motivation p {
      font-size: clamp(17px, 1.4vw, 19px);
      line-height: 1.75;
    }

    .motivation__closing {
      font-weight: 600;
      color: var(--heading);
    }

    /* Niedrige Laptop-Bildschirme: Das Thema passt komplett ins Bild. */
    @media (min-width: 1101px) and (max-height: 920px) {
      .motivation {
        gap: 12px;
        padding: 32px 48px;
      }
      .motivation p {
        font-size: 16px;
        line-height: 1.55;
      }
    }
  `,
})
export class HomeMotivationComponent {}
