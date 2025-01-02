import { BaseElement } from '../../common/baseElem.js';
import { Playfield } from '../gamePage/playfield/playfield.js';
import { ModalMenu } from '../menuPage/modalMenu/modalMenu.js';
import styles from './root.module.css';

export class Root extends BaseElement {
  constructor() {
    super('div', [styles.root]);

    const playfield = new Playfield();
    const modalMenu = new ModalMenu();

    this.append(playfield);
  }

  init() {
    this.appendTo(document.body);
  }
}
