# AI Agents Guide - Disciple.Tools Web Components

This file provides guidance to AI coding agents (like Claude Code, GitHub Copilot, etc.) when working with code in this repository.

## Project Overview

`@disciple.tools/web-components` is a library of standard web components built with [Lit](https://lit.dev/). These components are used across the [Disciple.Tools](https://github.com/DiscipleTools/disciple-tools-theme) ecosystem.

## Tech Stack

- **Framework**: [Lit](https://lit.dev/) (v3)
- **Language**: JavaScript (ES modules)
- **Documentation/Demo**: [Storybook](https://storybook.js.org/)
- **Testing**: [@web/test-runner](https://modern-web.dev/docs/test-runner/overview/) with [@open-wc/testing](https://open-wc.org/docs/testing/testing-package/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Localization**: [@lit/localize](https://lit.dev/docs/localization/overview/)

## Common Commands

### Development & Build
```bash
npm install          # Install dependencies
npm start            # Start Vite dev server for local demo
npm run build        # Build components for production (dist/)
npm run analyze      # Generate custom-elements.json manifest
```

### Storybook
```bash
npm run storybook          # Start local Storybook instance (port 8080)
npm run storybook:build    # Build static Storybook site
```

### Linting & Formatting
```bash
npm run lint          # Run ESLint and Prettier checks
npm run format        # Fix linting and formatting issues
```

### Testing
```bash
npm run test          # Run tests once with coverage
npm run test:watch    # Run tests in watch mode
```

### Localization
```bash
npm run localize:extract    # Extract strings from code to XLIFF files
npm run localize:build      # Build localized JS templates from XLIFF
```

## Development Workflow

### Creating or Updating Components
1. **Standards**: Strictly follow the guidelines in this file (Code Style, CSS Preferences, Writing Stories, Component Documentation) for component structure and implementation details.
2. **Base Classes**: 
   - Most form components should extend `DtFormBase` (from `src/components/form/dt-form-base.js`).
   - Generic components should extend `DtBase` (from `src/components/dt-base.js`).
3. **Component Files**: A standard component directory (e.g., `src/components/form/dt-text/`) includes:
   - `*.js`: The component implementation.
   - `*.stories.js`: Storybook stories.
   - `*.test.js`: Unit tests.
   - `docs.mdx`: Component documentation.
4. **Icons**: Use `this.renderIcons()` (available in `DtFormBase`) instead of manual icon tags where possible.
5. **Localization**: Use the `msg()` function from `@lit/localize` for all user-facing strings.
6. **Responsive Design**: Ensure components work well for touch, mouse, and keyboard input and that they scale appropriately on different screen sizes.

### Code Style
- **Indentation**: 2 spaces (Standard for JS/Lit projects).
- **Naming**: 
  - Components: `dt-component-name` (custom element tag), `DtComponentName` (class name).
  - Files: `dt-component-name.js`.
- **Properties**: Use camelCase for properties in JS and kebab-case for attributes in HTML.
- **Documentation**: Use JSDoc for properties and methods, and the class-level tags described in [Component Documentation](#component-documentation).
- Don't add JavaScript when CSS or HTML can solve the problem
- Keep markup clean and readable

### CSS Preferences
- Use CSS variables from base classes (`--primary-color`) and base CSS file instead of hard-coded values.
- For each component, inherit CSS variables from its base class (`DtFormBase`) and create additional CSS variables for component-specific styles 
  - Example: in `dt-text`, a border color should have a component-specific variable that falls back to the default: `var(--dt-text-border-color, var(--dt-form-border-color));`
- When editing an existing component, update the CSS variables according to the above 2 guidelines.
  - After any variables are changed in a component, update the `docs.mdx` file to reflect the changes.
- If the render function of a component uses input, select, or any other standard form elements, add a part attribute to it for advanced styling.
- Mobile-first responsive approach
  - Ensure all styles support touch input
- Ensure keyboard navigation support
  - Use tab index when appropriate to ensure keyboard navigation flows logically
- Prefer modern CSS (Grid, Flexbox, custom properties) over hacks
- Use relative units (rem, em) for typography and spacing
- Avoid !important except for utility overrides
- Keep specificity low and manageable

### Writing Stories
- For form components, set the title to be in the Components/Form/ directory, and use a human-friendly name for its title
- When writing stories, use the standard JSON object notation instead of Template.bind syntax.
```javascript
export const EnteredValue = {
  args: {
    value: 'Lorem Ipsum',
  },
};
```
- Use the render function to define the component markup and properties.
  - Use `ifDefined()` to prevent rendering of non-boolean properties that are undefined. `<dt-text id=${ifDefined(id)}`
  - Ensure at least all these standard properties are included and rendered:
    - id
    - name
    - label
    - value
    - disabled
    - required
    - requiredMessage
    - icon
    - iconAltText
    - private
      - This should replace isPrivate
      - When used in the HTML, it should be referenced as args.private and not destructured
    - privateLabel
    - loading
    - saved
    - error
    - slot
    - onChange
      - This should be set to `action('on-change')`
  - Set default values for the following properties:
    - `id = 'name',`
    - `name = 'field-name',`
    - `label = 'Field Name',`
    - `icon = 'https://cdn-icons-png.flaticon.com/512/1077/1077114.png',`
    - `iconAltText = 'Icon Alt Text',`
  - The render function should not include a style tag with the theme CSS
  - For all component events, ensure the `action()` function from `@storybook/addon-actions` is used to log the event details to the Actions panel
    - Specify defaults for all events in the args of the component's story definition: `args: { onChange: action('on-change') }`
- Ensure that at least these standard stories are included at a minimum. There may be additional stories that are specific to the component's functionality beyond these:
  - Empty
    - No value set
  - EnteredValue / SelectedValue
    - Value set to an expected value
    - The exact name of this may change if the component implements different value types. Just ensure there is a test that includes a pre-set value
  - SvgIcon
    - Show label icon as an SVG
    - The value of the slot should be 'SvgIcon', not actual svg content
    - Set `icon` to null
  - AutoSave
    - The value of onChange should be onAutoSave from stories-utils.js
  - Disabled
    - Set disabled to true
  - PrivateField
    - Set private to true
    - The privateLabel should be set to a meaningful value
  - Loading
    - Set loading to true
    - Shows loading icon
  - Saved
    - Set saved to true
    - Shows saved checkmark icon
  - Error
    - Set error to sample error message
  - ErrorSlot
    - Set slot to ErrorSlot
    - Used for testing links in the error message
    - Set error to '[Should show link here]' to make sure it doesn't show
  - BasicForm
    - Set FormDecorator
    - Set a value
    - Used with the action panel to test the value submitted with forms
  - Required
    - Set FormDecorator
    - Set required to true
    - Used to ensure a blank value will trigger the required message on form submission
  - RequiredCustomMessage
    - Set FormDecorator
    - Set required to true
    - Set requiredMessage to 'Custom error message'
    - Used to ensure a blank value will trigger the required message on form submission
  - LocalizeRTL
    - Use LocaleDecorator
    - Set dir to 'rtl'
    - Set lang to 'ar'
    - Used to ensure RTL styles are applied correctly
  
### Component Documentation

#### JSDoc (source of truth for the component API)
- Document the component's API with JSDoc in the component file. The Custom Elements Manifest analyzer (`npm run analyze`) reads it into `custom-elements.json`, and Storybook's `<Controls />` block renders it as tables in the docs page (Attributes, Properties, Events, Slots, CSS Shadow Parts, CSS Custom Properties).
- Add a class-level JSDoc comment with a short description and these tags:
  - `@slot name - Description` for every named slot (use `@slot - Description` for the default slot)
  - `@fires event-name - Description` for every event the component dispatches, including the shape of `detail`
  - `@csspart name - Description` for every `part` attribute in the render function
  - `@cssprop --property-name - Description. Default: value` for every component-specific CSS custom property
- Add a `/** ... */` comment above each property in `static get properties()` describing what it does.
- Internal reactive state should use `state: true, attribute: false` so it isn't exposed as an attribute.
- Mark internal state, getters, and methods with a `@private` (or `@protected`) JSDoc tag. `.storybook/preview.js` filters these out of the manifest so only the public API appears in the docs tables.
- **Avoid naming conflicts.** Don't use the same name for more than one of: an attribute/property, a slot, a CSS part, a CSS custom property, or an event. Storybook merges all of them into one set of args keyed by name, so a duplicate name silently drops one of the entries from the docs (e.g. a `footer` slot and a `footer` part means the slot is missing from the Slots table). Prefix parts by the area they belong to instead (`header-title`, `footer-close`).
- See `src/components/layout/dt-modal/dt-modal.js` for an example.

#### docs.mdx
- Use the `docs.mdx` file for the overview, `<Controls />`, and usage examples.
- Don't add hand-written sections for slots, events, CSS parts, or CSS custom properties. `<Controls />` already renders them from the JSDoc tags, and duplicate tables drift out of date. Put details like an event's `detail` payload in the `@fires` description instead.
  - This depends on the names being unique (see naming conflicts above). If an entry is missing from the `<Controls />` tables, check for a name conflict and rename rather than adding a hand-written table.
- Add sections for:
  - Parameters
    - `<Controls />`
  - Inheritance (if applicable)
    - Link to slots and CSS custom properties inherited from the base class (e.g. [DtFormBase](?path=/docs/architecture-base-classes--docs#slots)), since those aren't documented with JSDoc tags yet.
  - Usage
    - Short HTML/JS examples for non-obvious features (e.g. slot combinations, controlling the component with events)
- General guidance that applies to all components, such as how to use `::part()`, belongs in the architecture docs (`src/docs/architecture/`) instead of each component's docs.
- See `src/components/layout/dt-modal/docs.mdx` for an example.

## Testing Strategy
- Use `@open-wc/testing` for fixture-based testing.
- Use `@web/test-runner-commands` for simulating user interaction (typing, clicking).
- Ensure tests cover:
  - Default state
  - Property updates
  - Event dispatching (especially `change` events)
  - Accessibility (a11y)
- Add tests for any new features. Ensure they fail before the feature is implemented and pass when the feature is complete and enabled.
- Add stories to storybook for any new components or features.
- When testing dispatched events, do not use `oneEvent()` since it can often cause a timeout
  - Instead, declare `let eventDetail = null;` before the fixture is defined.
  - In the fixture, listen for the event and set `eventDetail = e.detail;` (e.g. `@change="${e => (eventDetail = e.detail)}"`)
  - After performing the intended action, test that eventDetail has the expected value.
    - `expect(eventDetail).to.not.be.null;`
    - e.g. `expect(eventDetail.newValue).to.have.members(['opt1','opt2']);`
- Avoid usage of wait timers such as `aTimeout(100)`
  - Instead, use `await nextFrame()` or `await waitUntil()` to wait for next animation frame or until a condition is met.

## Useful Patterns
- **Boolean Attributes**: Always include `{ type: Boolean }` in static properties if the attribute should be a toggle.
- **Event Dispatching**: Use event details to provide change event details `this.dispatchEvent(new CustomEvent('change', { detail: { value: this.value } }))` for form values.
```javascript
this.dispatchEvent(new CustomEvent('change', {
  detail: {
    field: this.name,
    oldValue: this.value,
    newValue: e.target.value, // use appropriate logic to determine what the new value is
  }
}
```
- **Slots**: Use standard slots or named slots as defined in `DtFormBase`.
