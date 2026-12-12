import{s as b,a as p,S as y}from"./story-text-ko-BIslXIuz.js";const g=Object.values(y);function l(){return g.map(t=>{const e=t.match(/^chapter(\d+)\.(.+)$/),o=e?Number.parseInt(e[1],10):0,n=e?.[2]??"unknown";return{key:t,chapter:o,section:n,ko:p[t]?.text??"",en:b[t]?.text??""}})}function u(t){return t.split(`
`).map(e=>e.length>0?`${e}  `:"").join(`
`).trimEnd()}function m(t=l()){return t.map(e=>{const o=e.section==="main"?"":` / ${e.section}`,n=`# Chapter ${String(e.chapter).padStart(2,"0")}${o}`,a=u(e.ko),r=u(e.en);return[n,a,r].filter(d=>d.length>0).join(`

`)}).join(`

`)}function c(t){return t.replace(/[&<>"']/g,e=>{switch(e){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";case"'":return"&#39;";default:return e}})}function h(t){return t>0?`Chapter ${String(t).padStart(2,"0")}`:"Unknown Chapter"}function i(t,e,o){const n=e.trim().length>0?c(e):`<span class="story-debug__empty">${o}</span>`;return`
    <section class="story-debug__column" aria-label="${t}">
      <h3>${t}</h3>
      <p>${n}</p>
    </section>
  `}function _(t){return`
    <article class="story-debug__chapter">
      <header class="story-debug__chapter-header">
        <div>
          <h2>${h(t.chapter)}</h2>
          <p>${c(t.section)} · ${c(t.key)}</p>
        </div>
      </header>
      <div class="story-debug__grid">
        ${i("KO",t.ko,"한국어 텍스트 없음")}
        ${i("EN",t.en,"영문 텍스트 없음")}
      </div>
    </article>
  `}function $(t){const e=l(),o=m(e);document.documentElement.classList.add("story-debug-root"),document.body.classList.add("story-debug-body"),t.classList.add("story-debug-app"),t.innerHTML=`
    <main class="story-debug">
      <header class="story-debug__topbar">
        <div>
          <p class="story-debug__eyebrow">Story Text Debug</p>
          <h1>한글 / 영문 전체 비교</h1>
        </div>
        <div class="story-debug__actions">
          <span>${e.length} entries</span>
          <button class="story-debug__mode-button is-active" type="button" data-story-debug-mode="compare">
            Compare
          </button>
          <button class="story-debug__mode-button" type="button" data-story-debug-mode="markdown">
            Markdown
          </button>
          <button class="story-debug__copy-button" type="button" data-story-debug-copy>
            Copy
          </button>
          <a href="/" aria-label="게임 화면으로 돌아가기">Game</a>
        </div>
      </header>
      <div class="story-debug__list" data-story-debug-panel="compare">
        ${e.map(_).join("")}
      </div>
      <section class="story-debug__markdown" data-story-debug-panel="markdown" hidden>
        <pre>${c(o)}</pre>
      </section>
    </main>
  `,f(t,o)}function f(t,e){const o=Array.from(t.querySelectorAll("[data-story-debug-mode]")),n=Array.from(t.querySelectorAll("[data-story-debug-panel]")),a=t.querySelector("[data-story-debug-copy]");for(const r of o)r.addEventListener("click",()=>{const d=r.dataset.storyDebugMode;for(const s of n)s.hidden=s.dataset.storyDebugPanel!==d;for(const s of o)s.classList.toggle("is-active",s===r)});a?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(e),a.textContent="Copied"}catch(r){console.error("[StoryTextDebug] Clipboard copy failed",r),a.textContent="Failed"}window.setTimeout(()=>{a.textContent="Copy"},1400)})}export{$ as renderStoryTextDebugView};
