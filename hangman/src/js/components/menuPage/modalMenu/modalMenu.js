import { BaseElement } from '../../../common/baseElem.js';
import styles from './modalMenu.module.css';

export class ModalMenu extends BaseElement {
  constructor() {
    super('dialog', [styles.modalMenu]);

    const title = new BaseElement('h1', [styles.title], {}, 'Hangman');
    const button = new BaseElement('button', [styles.buttonPlay], {}, 'Play');
    const menuBorder = new BaseElement('div', [styles.menuBorder]);
    menuBorder.append(button);
    this.append(title, menuBorder);
  }

  showModal() {
    this.appendTo(document.body);
    this._elem.showModal();
  }
}
