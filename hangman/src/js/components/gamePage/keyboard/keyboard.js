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
    this.drawKeyboard();
  }

  /**
   * @returns {void}
   */
  drawKeyboard() {
    /** @type {BaseElement} */
    const firstRow = new BaseElement('div', [styles.keyboardRow]);

    /** @type {BaseElement} */
    const secondRow = new BaseElement('div', [styles.keyboardRow]);

    /** @type {BaseElement} */
    const thirdRow = new BaseElement('div', [styles.keyboardRow]);

    /** @type {Array<BaseElement>} */
    const alphabet = Array.from(
      { length: Keyboard.ALPHABET.length },
      (_, idx) => new BaseElement('button', [styles.keyBoardButton], {}, Keyboard.ALPHABET[idx]),
    );

    for (let i = 0; i < Keyboard.ALPHABET.length; i++) {
      if (i <= Keyboard.FIRST_END_IDX) {
        firstRow.append(alphabet[i]);
      } else if (i <= Keyboard.SECOND_END_IDX) {
        secondRow.append(alphabet[i]);
      } else {
        thirdRow.append(alphabet[i]);
      }

      /**
       * @this {BaseElement}
       */
      this.append(firstRow, secondRow, thirdRow);
    }
    // console.log(firstRow);
    // console.log(alphabet);
  }
}
