# Umar Farooq Shaik | Editable portfolio
Open public/index.html directly for an offline preview. Offline edits are browser-local. On the hosted private site, sign in as the owner, click Edit portfolio, choose a section, change the fields and use Save changes. Cancel discards the current draft. Updates apply to existing fields and links. Changing contact text and its destination requires updating both fields.

Source files in public/:
- index.html holds the original text and links. Replace Umar-Farooq-Shaik.pdf under the same name to update the resume.
- style.css handles typography, layout and colours.
- script.js draws the graphic and handles the role examples.
- editor.js handles section editing. Saved values use field order, so migrate the saved JSON before adding or reordering fields.

The ZIP contains baseline content and code, not subsequent online edits. It is independent of the hosted site. Run node build.mjs in the original Sites checkout with its hosting manifest. The Worker requires Sites-managed authenticated headers and an R2 BUCKET binding. Do not trust client-supplied identity headers on other hosts. Static hosts do not support shared editing.
