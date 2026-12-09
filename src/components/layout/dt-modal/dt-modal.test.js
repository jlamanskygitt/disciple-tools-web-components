import { html } from 'lit';
import { fixture, expect, aTimeout, oneEvent } from '@open-wc/testing';

import './dt-modal.js';

/**
 * Wait for slotchange events to fire and the component to re-render.
 */
async function settle(el) {
  await aTimeout(0);
  await el.updateComplete;
}

function getFooter(el) {
  return el.shadowRoot.querySelector('footer');
}

function isFooterVisible(el) {
  return getComputedStyle(getFooter(el)).display !== 'none';
}

describe('dt-modal', () => {
  describe('footer collapse', () => {
    it('hides the footer when there are no buttons or footer content', async () => {
      const el = await fixture(
        html`<dt-modal hideButton>
          <div slot="content">Body</div>
        </dt-modal>`,
      );
      await settle(el);

      expect(isFooterVisible(el)).to.be.false;
    });

    it('shows the footer when closeButton is set', async () => {
      const el = await fixture(
        html`<dt-modal hideButton closeButton>
          <div slot="content">Body</div>
        </dt-modal>`,
      );
      await settle(el);

      expect(isFooterVisible(el)).to.be.true;
      expect(el.shadowRoot.querySelector('[part="footer-close"]')).to.exist;
    });

    it('shows the footer when the submit-button slot has content', async () => {
      const el = await fixture(
        html`<dt-modal hideButton>
          <div slot="content">Body</div>
          <button slot="submit-button" type="button">Submit</button>
        </dt-modal>`,
      );
      await settle(el);

      expect(isFooterVisible(el)).to.be.true;
    });

    it('shows the footer when the footer-content slot has content', async () => {
      const el = await fixture(
        html`<dt-modal hideButton>
          <div slot="content">Body</div>
          <div slot="footer-content">Footer note</div>
        </dt-modal>`,
      );
      await settle(el);

      expect(isFooterVisible(el)).to.be.true;
    });

    it('updates when slotted footer content is added and removed', async () => {
      const el = await fixture(
        html`<dt-modal hideButton>
          <div slot="content">Body</div>
        </dt-modal>`,
      );
      await settle(el);
      expect(isFooterVisible(el)).to.be.false;

      const button = document.createElement('button');
      button.slot = 'submit-button';
      button.textContent = 'Submit';
      el.appendChild(button);
      await settle(el);
      expect(isFooterVisible(el)).to.be.true;

      button.remove();
      await settle(el);
      expect(isFooterVisible(el)).to.be.false;
    });

    it('updates when closeButton is toggled', async () => {
      const el = await fixture(html`<dt-modal hideButton></dt-modal>`);
      await settle(el);
      expect(isFooterVisible(el)).to.be.false;

      el.closeButton = true;
      await settle(el);
      expect(isFooterVisible(el)).to.be.true;

      el.closeButton = false;
      await settle(el);
      expect(isFooterVisible(el)).to.be.false;
    });

    it('stays collapsed when ::part(footer) sets a display value', async () => {
      const style = document.createElement('style');
      style.textContent = 'dt-modal::part(footer) { display: flex; }';
      document.head.appendChild(style);

      try {
        const el = await fixture(html`<dt-modal hideButton></dt-modal>`);
        await settle(el);

        expect(isFooterVisible(el)).to.be.false;
      } finally {
        style.remove();
      }
    });
  });

  describe('close event', () => {
    it("sends action 'button' when the footer close button is clicked", async () => {
      const el = await fixture(
        html`<dt-modal hideButton closeButton isOpen></dt-modal>`,
      );
      await settle(el);

      const closeButton = el.shadowRoot.querySelector('[part="footer-close"]');
      setTimeout(() => closeButton.click());
      const event = await oneEvent(el, 'close');

      expect(event.detail.action).to.equal('button');
      expect(el.shadowRoot.querySelector('dialog').open).to.be.false;
    });

    it("sends action 'cancel' when the header X is clicked", async () => {
      const el = await fixture(html`<dt-modal hideButton isOpen></dt-modal>`);
      await settle(el);

      const headerClose = el.shadowRoot.querySelector('[part="header-close"]');
      setTimeout(() => headerClose.click());
      const event = await oneEvent(el, 'close');

      expect(event.detail.action).to.equal('cancel');
    });
  });
});
