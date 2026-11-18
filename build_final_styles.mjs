import fs from 'fs';

let css = fs.readFileSync('demo_styles.css', 'utf8');

// Append modal and case study styles
const extraStyles = `
/*=============== CASE STUDY DIALOG ===============*/
.case-dialog {
  background: transparent;
  border: 0;
  width: 100vw;
  max-width: 100vw;
  height: 100dvh;
  max-height: 100dvh;
  margin: 0;
  padding: 0;
}

.case-dialog::backdrop {
  background: hsla(240, 100%, 2%, 0.9);
  backdrop-filter: blur(16px);
}

.case-dialog__container {
  max-height: 100dvh;
  overflow-y: auto;
  background-color: var(--container-color);
  padding: 2.5rem 1.5rem;
  color: var(--text-color);
  border: 1px solid hsla(var(--hue), 60%, 64%, 0.2);
  border-radius: 2rem;
  max-width: 860px;
  margin: 2rem auto;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8);
}

.case-dialog__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-bottom: 1px solid hsla(240, 8%, 95%, 0.1);
  padding-bottom: 1.5rem;
  margin-bottom: 1.5rem;
}

.case-dialog__close {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  background: var(--body-color);
  border: 2px solid var(--first-color);
  border-radius: 50%;
  color: var(--title-color);
  font-size: 1.5rem;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.case-dialog__close:hover {
  transform: scale(1.1);
  box-shadow: 0 0 20px var(--first-color);
}

.case-dialog__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-block: 1.25rem;
}

.case-dialog__tag {
  background-color: var(--body-color);
  color: var(--first-color-light);
  border: 1px solid var(--first-color);
  padding: 0.35rem 0.85rem;
  border-radius: 2rem;
  font-size: var(--smaller-font-size);
  font-family: var(--second-font);
}

.case-dialog__problem {
  background-color: var(--body-color);
  border-left: 3px solid var(--first-color);
  padding: 1rem 1.25rem;
  border-radius: 0.5rem;
  margin-block: 1.5rem;
  font-size: var(--small-font-size);
  line-height: 1.6;
}

.case-dialog__section {
  background-color: var(--body-color);
  padding: 1.5rem;
  border-radius: 1.25rem;
  border: 1px solid hsla(240, 8%, 95%, 0.05);
  margin-top: 1.5rem;
}

.case-dialog__section-title {
  font-size: var(--h3-font-size);
  color: var(--title-color);
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  column-gap: 0.5rem;
}

.case-dialog__section-title span {
  color: var(--first-color);
  font-size: var(--smaller-font-size);
}

.case-dialog__bullets {
  display: grid;
  row-gap: 0.5rem;
  margin-top: 0.75rem;
}

.case-dialog__bullet {
  display: flex;
  align-items: center;
  column-gap: 0.5rem;
  font-size: var(--small-font-size);
}

.case-dialog__bullet i {
  color: var(--first-color);
  font-size: 0.75rem;
}

/* Architecture diagram inside dialog */
.arch-diagram {
  margin-top: 1.5rem;
  display: grid;
  gap: 1.5rem;
}

@media screen and (min-width: 576px) {
  .arch-diagram {
    grid-template-columns: 1fr 200px;
  }
}

.arch-layer {
  background-color: var(--container-color);
  border: 1px solid var(--first-color);
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  text-align: center;
  font-size: var(--smaller-font-size);
  font-family: var(--second-font);
  color: var(--title-color);
}

.arch-layer.is-first {
  border-style: dashed;
  color: var(--text-color);
}

.arch-layer.is-last {
  background-color: var(--first-color);
  color: var(--body-color);
  font-weight: var(--font-semi-bold);
}

.arch-arrow {
  text-align: center;
  color: var(--first-color);
  font-size: 0.85rem;
  margin-block: 0.15rem;
}

.arch-services {
  border-top: 1px dashed hsla(var(--hue), 60%, 64%, 0.3);
  padding-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  justify-content: center;
}

@media screen and (min-width: 576px) {
  .arch-services {
    border-top: none;
    border-left: 1px dashed hsla(var(--hue), 60%, 64%, 0.3);
    padding-left: 1rem;
    padding-top: 0;
  }
}

.arch-service-pill {
  background-color: var(--container-color);
  border: 1px solid hsla(var(--hue), 60%, 64%, 0.4);
  border-radius: 0.5rem;
  padding: 0.5rem;
  text-align: center;
  font-size: var(--smaller-font-size);
  color: var(--first-color-light);
}

/* Status message */
.contact__status {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  font-size: var(--small-font-size);
  text-align: center;
}

.contact__status.ok {
  background-color: hsla(140, 60%, 50%, 0.15);
  border: 1px solid hsl(140, 60%, 50%);
  color: hsl(140, 60%, 75%);
}

.contact__status.err {
  background-color: hsla(358, 60%, 50%, 0.15);
  border: 1px solid hsl(358, 60%, 50%);
  color: hsl(358, 60%, 75%);
}
`;

css += extraStyles;
fs.writeFileSync('src/styles.css', css, 'utf8');
console.log('Successfully written src/styles.css with exact Pinterest demo styling!');
