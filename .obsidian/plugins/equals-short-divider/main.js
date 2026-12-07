"use strict";

const { Plugin } = require("obsidian");

module.exports = class EqualsShortDivider extends Plugin {
    onload() {
        this.registerMarkdownPostProcessor((element) => {
            const paragraphs = Array.from(element.querySelectorAll("p"));
            if (element.matches("p")) paragraphs.unshift(element);

            for (const paragraph of paragraphs) {
                // Only a plain-text paragraph containing three equals signs.
                // Code, mathematical expressions and formatted text are left alone.
                if (paragraph.closest("pre, code, table, .math, mjx-container")) continue;
                if (paragraph.childNodes.length !== 1) continue;
                const text = paragraph.firstChild;
                if (text.nodeType !== 3 || !/^ {0,3}===[\t ]*\n?$/.test(text.textContent)) continue;

                paragraph.textContent = "";
                paragraph.classList.add("equals-short-divider");
                paragraph.setAttribute("role", "separator");
                paragraph.setAttribute("aria-orientation", "horizontal");
            }
        });
    }
};
