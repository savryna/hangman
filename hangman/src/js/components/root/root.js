import { BaseElement } from '../../common/baseElem.js';
import { Keyboard } from '../gamePage/keyboard/keyboard.js';
import { ModalMenu } from '../menuPage/modalMenu/modalMenu.js';
import styles from './root.module.css';

export class Root extends BaseElement {
  constructor() {
    super('div', [styles.root]);

    const keyboard = new Keyboard();
    const modal = new ModalMenu();

    this.append(modal, keyboard);
  }

  init() {
    this.appendTo(document.body);
  }
}
