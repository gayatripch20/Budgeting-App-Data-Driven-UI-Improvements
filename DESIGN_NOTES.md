# Design Notes

## Visual system
- Primary green: `#176B4B`
- Pale mint: `#E9F4ED`
- Warning amber: `#E1A13F`
- Page background: `#F6F8F6`
- Text: `#17211D`
- Headings: Manrope; body and controls: DM Sans

## Reusable components
Summary cards, budget progress rows, insight panel, transaction rows, savings progress, buttons, labelled form fields, modal dialog, and toast feedback.

## Interaction
The Add expense action opens a modal. The form validates the expense name and positive amount. A successful submission displays a confirmation. The modal closes using its close button, backdrop, or Escape key.
