import { html, css } from 'lit';
import { msg } from '@lit/localize';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import DtBase from '../../dt-base.js';

/**
 * Modal dialog with an optional opener button, header, and footer.
 *
 * The footer (divider and padding) is only shown when `closeButton` is set
 * or the `submit-button` or `footer-content` slot has content.
 *
 * @slot content - Body of the modal
 * @slot close-button - Label of the footer close button. Defaults to "Close".
 * @slot submit-button - Primary action button, shown after the close button
 * @slot footer-content - Other footer content, placed opposite the buttons
 *
 * @fires close - When the user closes the modal. `detail.action` is `'button'` for the footer close button, or `'cancel'` for the header X, Escape key, or a backdrop click.
 *
 * @csspart opener - Button that opens the modal
 * @csspart dialog - The `<dialog>` element
 * @csspart header - Header row containing the title and X button
 * @csspart header-title - Title heading
 * @csspart header-close - X button in the header
 * @csspart body - Scrollable container around the `content` slot
 * @csspart footer - Footer row containing `footer-buttons` and the `footer-content` slot
 * @csspart footer-buttons - Container for the close button and `submit-button` slot
 * @csspart footer-close - Close button in the footer
 *
 * @cssprop --dt-modal-background-color - Modal background. Default: `#fff`
 * @cssprop --dt-modal-color - Modal text color. Default: `#000`
 * @cssprop --dt-modal-padding - Padding inside the dialog. Default: `0em`
 * @cssprop --dt-modal-backdrop-color - Backdrop behind the modal. Default: `rgba(0, 0, 0, 0.25)`
 * @cssprop --dt-modal-animation - Backdrop animation. Default: `fade-in 0.75s`
 * @cssprop --dt-modal-button-color - Base button text color. Default: `#fff`
 * @cssprop --dt-modal-button-background - Base button background. Default: `#3f729b`
 * @cssprop --dt-modal-button-opener-color - Opener button text color
 * @cssprop --dt-modal-button-opener-background - Opener button background
 * @cssprop --dt-modal-close-button-color - Close button text color
 * @cssprop --dt-modal-close-button-background - Close button background. Default: `transparent`
 * @cssprop --dt-modal-close-button-border-color - Close button border color
 * @cssprop --dt-modal-close-button-hover-color - Close button hover text color
 * @cssprop --dt-modal-close-button-hover-background - Close button hover background. Default: `#38668c`
 * @cssprop --dt-modal-submit-button-color - Submit button text color
 * @cssprop --dt-modal-submit-button-background - Submit button background
 * @cssprop --dt-modal-submit-button-hover-background - Submit button hover background. Default: `#38668c`
 */
export class DtModal extends DtBase {
  static get styles() {
    return css`
      :host {
        display: block;
        font-family: var(--font-family);
      }
      :host:has(dialog[open]) {
        overflow: hidden;
      }

      .dt-modal {
        display: block;
        background: var(--dt-modal-background-color, #fff);
        color: var(--dt-modal-color, #000);
        max-inline-size: min(90dvw, 100%);
        max-block-size: min(80dvh, 100%);
        max-block-size: min(80dvb, 100%);
        margin: auto;
        height: fit-content;
        scrollbar-color: var(--border-color) transparent;
        padding: var(--dt-modal-padding, 0em);
        position: fixed;
        inset: 0;
        border-radius: 1em;
        border: none;
        box-shadow: var(--shadow-6);
        z-index: 1000;
        transition: opacity 0.1s ease-in-out;
      }
      .dt-modal.dt-modal--width {
        width: 80dvw;
        background-color: #fefefe;
        border-radius: 10px;
      }
      #modal-field-title {
      font-size: 2rem;
      }

      .dt-modal.bottom {
        position: fixed;
        margin-bottom: 0;
        border-bottom-left-radius: 0;
        border-bottom-right-radius: 0;
        max-inline-size: fit-content;
     }

     dialog:not([open]).bottom {
        opacity: 0;
        transform: translateY(100%);
        transition: 0.5s ease;
      }

      dialog[open].bottom {
        opacity: 1;
        transform: translateY(0);
        transition: 0.5s ease;
      }

     @media (max-width: 600px) {
        /* CSS rules specific to small mobile devices */
        .dt-modal.bottom {
          width: 100%;
          margin-left: 0;
          margin-right: 0;
        }
      }

      dialog:not([open]) {
        pointer-events: none;
        opacity: 0;
      }

      dialog::backdrop {
        background: var(--dt-modal-backdrop-color, rgba(0, 0, 0, 0.25));
        animation: var(--dt-modal-animation, fade-in 0.75s);
      }

      @keyframes fade-in {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      h1,
      h2,
      h3,
      h4,
      h5,
      h6 {
        line-height: 1.4;
        text-rendering: optimizeLegibility;
        color: inherit;
        font-style: normal;
        font-weight: 300;
        margin: 0;
      }

      form {
        height: fit-content;
        position: relative;
      }

      header {
        display: flex;
        justify-content: space-between;
        padding: 1em;
      }

      .button {
        color: var(--dt-modal-button-color, #fff);
        background: var(--dt-modal-button-background, #3f729b);
        font-size: 1rem;
        border: 0.1em solid var(--dt-modal-button-background, #000);
        border-radius: 0.25em;
        padding: 0.25rem 0.5rem;
        cursor: pointer;
        text-decoration: none;
      }

      .button.opener {
        color: var(--dt-modal-button-opener-color,var(--dt-modal-button-color, #fff) );
        background: var(--dt-modal-button-opener-background, var(--dt-modal-button-background, #3f729b) );
        border: 0.1em solid var(--dt-modal-button-opener-background, #000);
      }
      button.toggle {
        margin-inline-end: 0;
        margin-inline-start: auto;
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        display: flex;
        align-items: flex-start;
      }

      article {
        overflow: auto;
        padding: 0em 1em;
      }

      footer {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        padding: 1rem;
        border-top: 1px solid #ccc;
      }

      /* !important so ::part(footer) display overrides can't un-collapse it */
      footer.empty {
        display: none !important;
      }

      footer.footer-button{
      justify-content: flex-start;

      }

      .help-icon {
        -webkit-filter: invert(69%) sepia(1%) saturate(0) hue-rotate(239deg) brightness(94%) contrast(86%);
        filter: invert(69%) sepia(1%) saturate(0) hue-rotate(239deg) brightness(94%) contrast(86%);
        height: 1rem;
      }
      .dt-modal.header-blue-bg {
        header {
          background-color: #3f729b;
          color: #fff;
          text-align: center;
          #modal-field-title {
            font-size: 1.5rem;
            width: 100%;
          }
        }
        article {
          padding: 0em 1em;
        }
        footer {
          padding-inline: .7rem;
          justify-content: flex-end;
          .button {
            padding: 12px 14px;
          }
        }
      }
      .button img {
        height: 1em;
        width: 1em;
      }
      .footer-button {
        display: flex;
        gap: .5rem;
      }
      .footer-button .button,
      :host .footer-button ::slotted(.button) {
        min-height: 2.25rem;
      }
      /* Close button: outlined */
      .footer-button .button.close-button {
        color: var(--dt-modal-close-button-color, var(--dt-modal-button-background, #3f729b));
        background: var(--dt-modal-close-button-background, transparent);
        border-color: var(--dt-modal-close-button-border-color, var(--dt-modal-button-background, #3f729b));
      }
      .footer-button .button.close-button:hover {
        color: var(--dt-modal-close-button-hover-color, var(--dt-modal-button-color, #fff));
        background: var(--dt-modal-close-button-hover-background, #38668c);
        border-color: var(--dt-modal-close-button-hover-background, #38668c);
      }
      /* Submit button: filled with primary color */
      .footer-button ::slotted([slot="submit-button"]) {
        color: var(--dt-modal-submit-button-color, var(--dt-modal-button-color, #fff));
        background: var(--dt-modal-submit-button-background, var(--dt-modal-button-background, #3f729b));
        font-size: 1rem;
        border: 0.1em solid var(--dt-modal-submit-button-background, var(--dt-modal-button-background, #3f729b));
        border-radius: 0.25em;
        padding: 0.25rem 0.5rem;
        cursor: pointer;
      }
      .footer-button ::slotted([slot="submit-button"]:hover) {
        background: var(--dt-modal-submit-button-hover-background, #38668c);
        border-color: var(--dt-modal-submit-button-hover-background, #38668c);
      }
      @media screen and (min-width: 40em) {
          .dt-modal.dt-modal--full-width{
            max-width: 80rem;
            width: 90%;
        }
    }

     ::slotted([slot="content"]) {
      /* Styles for the content inside the named slot */
      font-size: 15px;;
    }
    `;
  }

  static get properties() {
    return {
      /** Title shown in the header. Underscores are replaced with spaces and the first letter is capitalized. */
      title: { type: String },
      /** Whether the modal is open. Set on load to open the modal immediately. */
      isOpen: { type: Boolean },
      /** Hide the header (title and X button) */
      hideHeader: { type: Boolean },
      /** Hide the button that opens the modal. Use when opening the modal from elsewhere via an `open` event. */
      hideButton: { type: Boolean },
      /** Classes to add to the opener button, as a `classMap` object: `{ alert: true }` */
      buttonClass: { type: Object },
      /** Inline styles to add to the opener button, as a `styleMap` object: `{ padding: '1rem' }` */
      buttonStyle: { type: Object },
      /** Classes to add to the `<dialog>`, as a `classMap` object. e.g. `{ 'header-blue-bg': true }` */
      headerClass: { type: Object },
      /** URL of an icon shown in the opener button */
      imageSrc: { type: String },
      /** Inline styles for the opener button icon, as a `styleMap` object */
      imageStyle: { type: Object },
      /** Text label of the opener button */
      buttonLabel: { type: String },
      /** URL of a small (15px) image shown at the start of the opener button */
      dropdownListImg: { type: String },
      /** Show a close button in the footer. Its label can be changed with the `close-button` slot. */
      closeButton: { type: Boolean },
      /** Anchor the modal to the bottom of the viewport, sliding up when opened */
      bottom: { type: Boolean },
      /** @private Which footer slots currently have content, keyed by slot name */
      _filledFooterSlots: { type: Object, state: true, attribute: false },
    };
  }

  /**
   * Track which footer slots have content so the footer can collapse
   * (no divider or padding) when there is nothing to show in it.
   */
  _onFooterSlotChange(e) {
    const slot = e.target;
    const hasContent = slot
      .assignedNodes({ flatten: true })
      .some(
        node =>
          node.nodeType === Node.ELEMENT_NODE ||
          node.textContent.trim() !== '',
      );
    this._filledFooterSlots = {
      ...this._filledFooterSlots,
      [slot.name]: hasContent,
    };
  }

  /** @private */
  get _hasFooterContent() {
    return (
      this.closeButton ||
      Object.values(this._filledFooterSlots).some(Boolean)
    );
  }

  constructor() {
    super();
    /** @private */
    this._filledFooterSlots = {};
    this.addEventListener('open', () => this._openModal());
    this.addEventListener('close', () => this._closeModal());
  }

 _openModal() {
  this.isOpen = true;
 this.shadowRoot.querySelector('dialog').showModal();
 document.querySelector('body').style.overflow = "hidden"
  }

  /** @private Format a title coming from the backend for display */
  get formattedTitle() {
    if (!this.title) return '';
    const formattedTitle = this.title.replace(/_/g, ' ');
    return formattedTitle.charAt(0).toUpperCase() + formattedTitle.slice(1);
  }

  _dialogHeader(svg) {
    if (!this.hideHeader) {
      return html`
      <header part="header">
            <h1 id="modal-field-title" class="modal-header" part="header-title">${this.formattedTitle}</h1>
            <button @click="${this._cancelModal}" class="toggle" part="header-close">${svg}</button>
          </header>
      `;
    }
    return html``;
  }

  _closeModal() {
    this.isOpen = false;
    this.shadowRoot.querySelector('dialog').close();
    document.querySelector('body').style.overflow = "initial"
  }

  _cancelModal() {
    this._triggerClose('cancel');
  }

  _triggerClose(action) {
    this.dispatchEvent(new CustomEvent('close', {
      detail: {
        action,
      },
    }));
  }

  _dialogClick(e) {
    if (e.target.tagName !== 'DIALOG') {
      // This prevents issues with forms
      return;
    }

    // Close the modal if the user clicks outside of the modal
    const rect = e.target.getBoundingClientRect();

    const clickedInDialog =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;

    if (clickedInDialog === false) {
      this._cancelModal();
    }
  }

  _dialogKeypress(e) {
    if (e.key === 'Escape') {
      this._cancelModal();
    }
  }

  firstUpdated() {
    if (this.isOpen) {
      this._openModal();
    }
  }

  _onButtonClick() {
    this._triggerClose('button');
  }

  /** @private */
  get classes() {
    const classes = {
      ...this.headerClass,
      'no-header': this.hideHeader,
      'bottom': this.bottom,
    };
    return classes;
  }

  render() {
    // prettier-ignore
    const svg = html`
      <svg viewPort="0 0 12 12" version="1.1" width='12' height='12'>
          xmlns="http://www.w3.org/2000/svg">
        <line x1="1" y1="11"
              x2="11" y2="1"
              stroke="currentColor"
              stroke-width="2"/>
        <line x1="1" y1="1"
              x2="11" y2="11"
              stroke="currentColor"
              stroke-width="2"/>
      </svg>
    `;
    return html`
      <dialog
        id=""
        class="dt-modal dt-modal--width ${classMap(this.classes)}"
        part="dialog"
        @click=${this._dialogClick}
        @keypress=${this._dialogKeypress}
      >
        <form method="dialog" class=${this.hideHeader ? "no-header" : ""}>
      ${this._dialogHeader(svg)}
          <article part="body">
            <slot name="content"></slot>
          </article>
          <footer class=${this._hasFooterContent ? '' : 'empty'} part="footer">
          <div class="footer-button" part="footer-buttons">
          ${this.closeButton ? html`
            <button
              class="button small close-button"
              part="footer-close"
              data-close=""
              aria-label="Close reveal"
              type="button"
              @click=${this._onButtonClick}
            >
              <slot name="close-button">${msg('Close')}</slot>
              </button>

            `:''}
            <slot
              name="submit-button"
              @slotchange=${this._onFooterSlotChange}
            ></slot>
          </div>
          <slot name="footer-content" @slotchange=${this._onFooterSlotChange}></slot>
          </footer>
        </form>
      </dialog>

      ${!this.hideButton
        ? html`
      <button
        class="button small opener ${classMap(this.buttonClass || {})}"
        part="opener"
        data-open=""
        aria-label="Open reveal"
        type="button"
        @click="${this._openModal}"
        style=${styleMap(this.buttonStyle || {})}
      >
      ${this.dropdownListImg ? html`<img src=${this.dropdownListImg} alt="" style="width = 15px; height : 15px">`:''}
      ${this.imageSrc
            ? html`<img
                   src="${this.imageSrc}"
                   alt="${this.buttonLabel} icon"
                   class="help-icon"
                   style=${styleMap(this.imageStyle || {})}
                 />`
            : ''}
      ${this.buttonLabel
            ? html`${this.buttonLabel}` : ''}
      </button>
      ` : null}
    `;
  }
}

window.customElements.define('dt-modal', DtModal);
