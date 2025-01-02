import { BaseElement } from '../../../common/baseElem.js';
import styles from './modalMenu.module.css';

export class ModalMenu extends BaseElement {
  constructor() {
    super('dialog', [styles.modalMenu]);

    const title = new BaseElement('h1', [styles.title], {}, 'Hangman');
    this.button = new BaseElement('button', [styles.buttonPlay], {}, 'Play');
    const menuBorder = new BaseElement('div', [styles.menuBorder]);
    menuBorder.append(this.button);
    this.append(title, menuBorder);
    this.showModal();
    this.hoveredPlayButton();
    this.button.addEventListener('click', () => this.closeModal());
  }

  showModal() {
    this.appendTo(document.body);
    this._elem.showModal();
  }

  closeModal() {
    this.closeAnimation();
    setTimeout(() => this._elem.close(), 1000);

    // console.log('click');
  }

  closeAnimation() {
    this.controlClass(styles.click);
  }

  hoveredPlayButton() {
    this.button.addEventListener('mouseenter', () => {
      this.controlClass(styles.hovered);
    });
    this.button.addEventListener('mouseleave', () => {
      this.controlClass(styles.hovered, false);
    });
  }
}
