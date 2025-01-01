import { BaseElement } from '../../common/baseElem.js';
import { Keyboard } from '../gamePage/keyboard/keyboard.js';
import { ModalMenu } from '../menuPage/modalMenu/modalMenu.js';
import styles from './root.module.css';

export class Root extends BaseElement {
  constructor() {
    super('div', [styles.root]);

    this.keyboard = new Keyboard();
    this.modal = new ModalMenu();
    this.modal.showModal();

    this.append(this.keyboard);
  }

  init() {
    this.appendTo(document.body);
  }
}
