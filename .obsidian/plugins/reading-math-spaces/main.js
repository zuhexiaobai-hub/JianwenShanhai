"use strict";

const { Plugin, MarkdownRenderChild } = require("obsidian");

const SPACE_CLASS = "reading-math-natural-space";
const INLINE_MATH = ".math-inline";
const HAN = /\p{Script=Han}/u;
const ENGLISH = /[A-Za-z]/;
const BLOCKS = "p,li,td,th,h1,h2,h3,h4,h5,h6,blockquote,div";
const SKIP = "pre,code,.math,mjx-container,svg,script,style,button,input,textarea,select,.metadata-container,.frontmatter-container";
const BARRIERS = SKIP + ",br,hr,img,canvas,iframe,p,li,ul,ol,td,th,h1,h2,h3,h4,h5,h6,blockquote,div";

function isReading(root) {
  return Boolean(root.closest(".markdown-preview-view")) &&
    !root.closest(".markdown-source-view");
}

function characterKind(character) {
  if (HAN.test(character)) return "han";
  if (ENGLISH.test(character)) return "english";
  return "other";
}

function shouldRestore(left, right) {
  return (left === "han" && (right === "english" || right === "math")) ||
    (right === "han" && (left === "english" || left === "math")) ||
    (left === "english" && right === "english");
}

function edgeLeaf(node, direction) {
  if (node.nodeType === 3) return node.data.length ? node : null;
  if (node.nodeType !== 1) return null;
  if (node.matches(INLINE_MATH) || node.matches(BARRIERS)) return node;
  let child = direction < 0 ? node.lastChild : node.firstChild;
  while (child) {
    const found = edgeLeaf(child, direction);
    if (found) return found;
    child = direction < 0 ? child.previousSibling : child.nextSibling;
  }
  return null;
}

function adjacentLeaf(start, direction, boundary) {
  let cursor = start;
  while (cursor && cursor !== boundary) {
    const sibling = direction < 0 ? cursor.previousSibling : cursor.nextSibling;
    if (sibling) {
      const found = edgeLeaf(sibling, direction);
      if (found) return found;
      cursor = sibling;
    } else {
      cursor = cursor.parentNode;
    }
  }
  return null;
}

function boundaryFor(element, root) {
  const block = element.closest(BLOCKS);
  return block && root.contains(block) ? block : root;
}

function kindAtEdge(node, offset, direction, boundary) {
  while (node) {
    if (node.nodeType !== 3) {
      return node.nodeType === 1 && node.matches(INLINE_MATH) ? "math" : "other";
    }
    let index = direction < 0 ? offset - 1 : offset;
    while (index >= 0 && index < node.data.length) {
      if (node.data[index] === " ") { index += direction; continue; }
      // Include supplementary-plane Han characters when reading backwards.
      if (direction < 0 && index > 0 &&
          node.data.charCodeAt(index) >= 0xDC00 && node.data.charCodeAt(index) <= 0xDFFF &&
          node.data.charCodeAt(index - 1) >= 0xD800 && node.data.charCodeAt(index - 1) <= 0xDBFF) index--;
      return characterKind(String.fromCodePoint(node.data.codePointAt(index)));
    }
    node = adjacentLeaf(node, direction, boundary);
    offset = node && node.nodeType === 3 && direction < 0 ? node.data.length : 0;
  }
  return "other";
}

function kindNextTo(element, direction, boundary) {
  const node = adjacentLeaf(element, direction, boundary);
  return kindAtEdge(node, node && node.nodeType === 3 && direction < 0 ? node.data.length : 0,
    direction, boundary);
}

function unwrap(span) {
  span.replaceWith(...Array.from(span.childNodes));
}

function restoreRoot(root) {
  for (const span of root.querySelectorAll("." + SPACE_CLASS)) unwrap(span);
}

function processRoot(root) {
  if (!isReading(root) || root.closest(SKIP)) return;

  // Preserve valid spans; this also keeps repeated postprocessing idempotent.
  for (const span of root.querySelectorAll("." + SPACE_CLASS)) {
    const boundary = boundaryFor(span, root);
    if (span.closest(SKIP) || !/^ +$/.test(span.textContent) ||
        !shouldRestore(kindNextTo(span, -1, boundary), kindNextTo(span, 1, boundary))) {
      unwrap(span);
    }
  }

  const walker = root.ownerDocument.createTreeWalker(root, 4);
  const texts = [];
  while (walker.nextNode()) {
    const text = walker.currentNode;
    if (!text.parentElement.closest(SKIP + ",." + SPACE_CLASS)) texts.push(text);
  }
  for (const text of texts) {
    const boundary = boundaryFor(text.parentElement, root);
    const ranges = [];
    for (const match of text.data.matchAll(/ +/g)) {
      const left = kindAtEdge(text, match.index, -1, boundary);
      const right = kindAtEdge(text, match.index + match[0].length, 1, boundary);
      if (shouldRestore(left, right)) ranges.push([match.index, match[0].length]);
    }
    for (const [from, length] of ranges.reverse()) {
      const target = from ? text.splitText(from) : text;
      if (length < target.data.length) target.splitText(length);
      const span = root.ownerDocument.createElement("span");
      span.className = SPACE_CLASS;
      target.parentNode.replaceChild(span, target);
      span.appendChild(target);
    }
  }
}

class ReadingSpaceChild extends MarkdownRenderChild {
  constructor(root, owner) {
    super(root);
    this.owner = owner;
    this.stopped = false;
  }

  onload() {
    const win = this.containerEl.ownerDocument.defaultView;
    this.observer = new win.MutationObserver(records => {
      const blocks = new Set();
      for (const record of records) {
        let element = record.target.nodeType === 3 ? record.target.parentElement : record.target;
        if (!element) continue;
        const math = element.closest(".math");
        // Inner MathJax changes cannot change the type of adjacent content.
        if (math && element !== math) continue;
        if (math) element = math.parentElement;
        if (!element || element.closest(SKIP)) continue;
        const block = element.closest(BLOCKS);
        blocks.add(block && this.containerEl.contains(block) ? block : this.containerEl);
      }
      this.refresh(blocks);
    });
    this.refresh([this.containerEl]);
  }

  observe() {
    this.observer.observe(this.containerEl, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ["class"]
    });
  }

  refresh(roots) {
    if (this.stopped || this.owner.stopping) return;
    // A postprocessor may run while other block changes are still queued.
    const pending = this.observer.takeRecords();
    this.observer.disconnect();
    try {
      if (!isReading(this.containerEl)) {
        restoreRoot(this.containerEl);
      } else if (pending.length) {
        processRoot(this.containerEl);
      } else {
        for (const root of roots) {
          if (root === this.containerEl || this.containerEl.contains(root)) processRoot(root);
        }
      }
    } finally {
      if (!this.stopped && !this.owner.stopping) this.observe();
    }
  }

  onunload() {
    this.stopped = true;
    if (this.observer) this.observer.disconnect();
    restoreRoot(this.containerEl);
    this.owner.roots.delete(this.containerEl);
  }
}

module.exports = class ReadingMathSpaces extends Plugin {
  onload() {
    this.roots = new Map();
    this.stopping = false;
    this.registerMarkdownPostProcessor(element => {
      if (!isReading(element)) return;
      const child = this.attachRoot(element.closest(".markdown-preview-view"));
      child.refresh([element]);
    }, 100);
    this.registerEvent(this.app.workspace.on("layout-change", () => this.attachOpenViews()));
    this.registerEvent(this.app.workspace.on("file-open", () => this.attachOpenViews()));
    this.app.workspace.onLayoutReady(() => this.attachOpenViews());
    this.addCommand({
      id: "refresh-reading-math-spaces",
      name: "刷新阅读视图中的默认空格",
      callback: () => {
        this.attachOpenViews();
        for (const child of this.roots.values()) child.refresh([child.containerEl]);
      }
    });
  }

  attachRoot(root) {
    if (!this.roots.has(root)) {
      const child = new ReadingSpaceChild(root, this);
      this.roots.set(root, child);
      this.addChild(child);
    }
    return this.roots.get(root);
  }

  attachOpenViews() {
    if (this.stopping) return;
    for (const [root, child] of Array.from(this.roots)) {
      if (!root.isConnected || !isReading(root)) this.removeChild(child);
    }
    for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
      for (const root of leaf.view.containerEl.querySelectorAll(".markdown-preview-view")) {
        if (isReading(root)) this.attachRoot(root);
      }
    }
  }

  onunload() {
    this.stopping = true;
    for (const child of Array.from(this.roots.values())) child.unload();
  }
};
