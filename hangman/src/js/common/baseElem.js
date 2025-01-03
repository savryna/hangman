export class BaseElement {
  /**
   *
   * @param {string} tag tag name
   * @param {Array<string>} cssClasses array of cssClasses
   * @param {Object<string,string>} attributes object of key-value pairs which are element's attributes
   * @param {string} innerContent created element's inner content
   */
  constructor(tag, cssClasses = [], attributes = {}, innerContent = '') {
    this._elem = document.createElement(tag);
    this.addClasses(cssClasses);
    this.setAttributes(attributes);
    this._elem.innerHTML = innerContent;
  }

  /**
   *
   * @param {Array<string>} cssClasses array of CSS classes
   */
  addClasses(cssClasses) {
    this._elem.classList.add(...cssClasses);
  }

  /**
   *
   * @param {string} innerContent element's inner content
   */
  setInnerHTML(innerContent) {
    this._elem.innerHTML = innerContent;
  }

  /**
   *
   * @returns {string} element's inner content
   */
  getInnerHTML() {
    return this._elem.innerHTML;
  }

  /**
   *
   * @param {Array<string>} attributes array of attributes to be removed
   */
  removeAttributes(attributes) {
    attributes.forEach((atr) => this._elem.removeAttribute(atr));
  }

  /**
   *
   * @param  {Array<HTMLElement|BaseElement>} children
   */
  append(...children) {
    children.forEach((child) => {
      if (child instanceof HTMLElement) {
        this._elem.append(child);
      } else if (child instanceof BaseElement) {
        this._elem.append(child._elem);
      }
    });
  }

  /**
   *
   * @param {HTMLElement|BaseElement} parent
   */
  appendTo(parent) {
    if (parent instanceof HTMLElement || parent instanceof BaseElement) {
      parent.append(this._elem);
    } else {
      throw new Error('parent not instanceof HTMLElement or BaseElement');
    }
  }

  /**
   *
   * @param {Object<string, string>} atrs
   */
  setAttributes(atrs) {
    Object.entries(atrs).forEach(([key, val]) => this._elem.setAttribute(key, val));
  }

  /**
   *
   * @param {string} atr attribute's name
   * @returns {string|null} attribute's value
   */
  getAttribute(atr) {
    return this._elem.getAttribute(atr);
  }

  /**
   * Removes current element
   */
  remove() {
    this._elem.remove();
  }

  /**
   * Removes element's children
   */
  removeChildren() {
    this._elem.innerHTML = '';
  }

  /**
   *
   * @param {string} cssClass CSS class to toggle
   * @param {boolean} option if true - add CSS class, else - remove CSS class
   */
  toggleClass(cssClass, option) {
    this._elem.classList.toggle(cssClass, option);
  }

  /**
   * Checks if element has specified CSS class
   * @param {string} cssClass
   * @returns {boolean}
   */
  hasClass(cssClass) {
    return this._elem.classList.contains(cssClass);
  }

  /**
   * Adds event listener
   * @param {keyof HTMLElementEventMap} event DOM event
   * @param {VoidFunction} callback callback to execute when event fires
   */
  addEventListener(event, callback) {
    this._elem.addEventListener(event, callback);
  }

  /**
   * Gets inner text of the element
   * @returns {string} element's inner text
   */
  getInnerText() {
    return this._elem.innerText;
  }
}
