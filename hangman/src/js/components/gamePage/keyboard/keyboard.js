import { BaseElement } from '../../../common/baseElem';
import styles from './keyboard.module.css';

/**
 * @template T
 * @extend {Set<T>}
 */
export class Keyboard extends BaseElement {
  /** @type {Array<string>}*/
  static ALPHABET = [
    'q',
    'w',
    'e',
    'r',
    't',
    'y',
    'u',
    'i',
    'o',
    'p',
    'a',
    's',
    'd',
    'f',
    'g',
    'h',
    'j',
    'k',
    'l',
    'z',
    'x',
    'c',
    'v',
    'b',
    'n',
    'm',
  ];

  /** @type {number} */
  static FIRST_END_IDX = 10;
  // static FIRST_ROW = Keyboard.ALPHABET.slice(0, Keyboard.FIRST_END_IDX);

  /** @type {number} */
  static SECOND_END_IDX = 19;
  // static SECOND_ROW = Keyboard.ALPHABET.slice(Keyboard.FIRST_END_IDX, Keyboard.SECOND_END_IDX);

  /** @type {number} */
  static THIRD_END_IDX = 26;
  // static THIRD_ROW = Keyboard.ALPHABET.slice(Keyboard.SECOND_END_IDX, Keyboard.THIRD_END_IDX);

  constructor() {
    super('div', [styles.keyBoardWrapper]);
    /**
     * @type {Array<BaseElement>}
     */
    this.alphabetButtons = [];
    this.drawKeyboard();
    document.addEventListener('keydown', (event) => this.usePhysicKeyboard(event));
    document.addEventListener('keyup', (event) => this.usePhysicKeyboard(event));
  }

  /**
   *
   * @returns {Object<string, BaseElement>}
   */
  getObjAlphabetButton() {
    /**
     * @type {Object<string, BaseElement>}
     */
    const objAlphabetBtn = {};
    for (let i = 0; i < Keyboard.ALPHABET.length; i++) {
      objAlphabetBtn[Keyboard.ALPHABET[i]] = this.alphabetButtons[i];
    }
    return objAlphabetBtn;
  }

  drawKeyboard() {
    this.alphabetButtons = Array.from(
      { length: Keyboard.ALPHABET.length },
      (_, idx) => new BaseElement('button', [styles.keyBoardButton], {}, Keyboard.ALPHABET[idx]),
    );

    // this.getKeyboardButtons(this.alphabetButtons);
    /** @type {BaseElement} */
    const firstRow = new BaseElement('div', [styles.keyboardRow]);

    /** @type {BaseElement} */
    const secondRow = new BaseElement('div', [styles.keyboardRow]);

    /** @type {BaseElement} */
    const thirdRow = new BaseElement('div', [styles.keyboardRow]);

    /** @type {Array<BaseElement>} */

    for (let i = 0; i < Keyboard.ALPHABET.length; i++) {
      if (i < Keyboard.FIRST_END_IDX) {
        firstRow.append(this.alphabetButtons[i]);
      } else if (i < Keyboard.SECOND_END_IDX) {
        secondRow.append(this.alphabetButtons[i]);
      } else {
        thirdRow.append(this.alphabetButtons[i]);
      }

      /**
       * @this {BaseElement}
       */
      this.append(firstRow, secondRow, thirdRow);
    }
  }

  /**
   *
   * @param {KeyboardEvent} event
   */
  usePhysicKeyboard(event) {
    const keyButton = this.getObjAlphabetButton();
    if (event.code === 'KeyQ') {
      console.log('Q');
      this.clickAnimation(keyButton.q, event);
      // keyButton.q.toggleClass(styles.active, true);
    }
    if (event.code === 'KeyW') {
      console.log('W');
      this.clickAnimation(keyButton.w, event);
    }
    if (event.code === 'KeyE') {
      console.log('E');
      this.clickAnimation(keyButton.e, event);
    }
    if (event.code === 'KeyR') {
      console.log('R');
      this.clickAnimation(keyButton.r, event);
    }
    if (event.code === 'KeyT') {
      console.log('T');
      this.clickAnimation(keyButton.t, event);
    }
    if (event.code === 'KeyY') {
      console.log('Y');
      this.clickAnimation(keyButton.y, event);
    }
    if (event.code === 'KeyU') {
      console.log('U');
      this.clickAnimation(keyButton.u, event);
    }
    if (event.code === 'KeyI') {
      console.log('I');
      this.clickAnimation(keyButton.i, event);
    }
    if (event.code === 'KeyO') {
      console.log('O');
      this.clickAnimation(keyButton.o, event);
    }
    if (event.code === 'KeyP') {
      console.log('P');
      this.clickAnimation(keyButton.p, event);
    }
    if (event.code === 'KeyA') {
      console.log('A');
      this.clickAnimation(keyButton.a, event);
    }
    if (event.code === 'KeyS') {
      console.log('S');
      this.clickAnimation(keyButton.s, event);
    }
    if (event.code === 'KeyD') {
      console.log('D');
      this.clickAnimation(keyButton.d, event);
    }
    if (event.code === 'KeyF') {
      console.log('F');
      this.clickAnimation(keyButton.f, event);
    }
    if (event.code === 'KeyG') {
      console.log('G');
      this.clickAnimation(keyButton.g, event);
    }
    if (event.code === 'KeyH') {
      console.log('H');
      this.clickAnimation(keyButton.h, event);
    }
    if (event.code === 'KeyJ') {
      console.log('J');
      this.clickAnimation(keyButton.j, event);
    }
    if (event.code === 'KeyK') {
      console.log('K');
      this.clickAnimation(keyButton.k, event);
    }
    if (event.code === 'KeyL') {
      console.log('L');
      this.clickAnimation(keyButton.l, event);
    }
    if (event.code === 'KeyZ') {
      console.log('Z');
      this.clickAnimation(keyButton.z, event);
    }
    if (event.code === 'KeyX') {
      console.log('X');
      this.clickAnimation(keyButton.x, event);
    }
    if (event.code === 'KeyC') {
      console.log('C');
      this.clickAnimation(keyButton.c, event);
    }
    if (event.code === 'KeyV') {
      console.log('V');
      this.clickAnimation(keyButton.v, event);
    }
    if (event.code === 'KeyB') {
      console.log('B');
      this.clickAnimation(keyButton.b, event);
    }
    if (event.code === 'KeyN') {
      console.log('N');
      this.clickAnimation(keyButton.n, event);
    }
    if (event.code === 'KeyM') {
      console.log('M');
      this.clickAnimation(keyButton.m, event);
    }
  }

  /**
   *
   * @param {BaseElement} btn
   * @param {KeyboardEvent} event
   */
  clickAnimation(btn, event) {
    if (event.type === 'keydown') {
      btn.toggleClass(styles.active, true);
    }
    if (event.type === 'keyup') {
      btn.toggleClass(styles.active, false);
    }
  }
}
