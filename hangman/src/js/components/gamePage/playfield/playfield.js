import { BaseElement } from '../../../common/baseElem.js';
import { Keyboard } from '../../../components/gamePage/keyboard/keyboard.js';
import styles from './playfield.module.css';

export class Playfield extends BaseElement {
  HANGMAN_SRC = {
    headSrc: 'src/img/head.png',
    bodySrc: 'src/img/body.png',
    rightHandSrc: 'src/img/right-hand.png',
    leftHandSrc: 'src/img/left-hand.png',
    rightLegSrc: 'src/img/right-leg.png',
    leftLegSrc: 'src/img/hangman8.png',
  };

  constructor() {
    super('div', [styles.playfield]);

    const leftBlock = new BaseElement('div', [styles.leftBlock]);
    const hangmanImg = new BaseElement('img', [styles.hangmanImg], {
      alt: 'hangman image',
      src: this.HANGMAN_SRC.leftLegSrc,
    });
    const rightBlock = new BaseElement('div', [styles.rightBlock]);
    const question = new BaseElement(
      'p',
      [styles.question],
      {},
      'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eum, optio?',
    );

    const answerWrapper = new BaseElement('div', [styles.answerWrapper], {}, 'ANSWER');
    const keyboard = new Keyboard();

    leftBlock.append(hangmanImg);
    rightBlock.append(question, answerWrapper, keyboard);
    this.append(leftBlock, rightBlock);
  }
}
