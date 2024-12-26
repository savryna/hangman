import { BaseElement } from '../../common/baseElem.js';
import styles from './root.module.css';

export class Root extends BaseElement {
  constructor() {
    super('div', [styles.root]);
  }

  init() {
    this.appendTo(document.body);
  }
}
