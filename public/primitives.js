// Native RTL ports of shadcn/ui New York registry primitives (MIT; see licenses).
// Keep semantic controls and variant contracts while replacing React/CVA/Tailwind with local markup and CSS.
const buttonVariants={primary:'default',secondary:'outline',plain:'ghost','icon-btn':'outline'};
const buttonStyle=(kind)=>`class="btn ${kind}" data-slot="button" data-variant="${buttonVariants[kind]||'default'}" data-size="${kind==='icon-btn'?'icon':'default'}"`;
export const btn=(text,kind='primary',attrs='')=>`<button ${buttonStyle(kind)} ${attrs}>${text}</button>`;
export const link=(href,text,kind='secondary',attrs='')=>`<a ${buttonStyle(kind)} href="${href}" ${attrs}>${text}</a>`;
export const input=(attrs)=>`<input data-slot="input" ${attrs}>`;
export const chip=(text)=>`<span class="badge" data-slot="badge" data-variant="secondary">${text}</span>`;
export const card=(classes,heading,body,description='')=>`<section class="${classes}" data-slot="card"><div data-slot="card-header"><h2 data-slot="card-title">${heading}</h2>${description?`<p data-slot="card-description">${description}</p>`:''}</div><div data-slot="card-content">${body}</div></section>`;
