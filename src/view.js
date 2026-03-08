/**
 * Front-end view script for the Telex Text Animator block.
 * Uses IntersectionObserver to replay animations when blocks scroll into view.
 */
(function () {
	"use strict";

	const BLOCK_SELECTOR = ".wp-block-telex-block-animation-blocks";

	function replayAnimation(block) {
		const animEl = block.querySelector(".tta-animation");
		if (!animEl) {
			return;
		}

		// Clone and replace to restart CSS animations.
		const clone = animEl.cloneNode(true);
		animEl.parentNode.replaceChild(clone, animEl);
	}

	function initObserver() {
		const blocks = document.querySelectorAll(BLOCK_SELECTOR);
		if (!blocks.length) {
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						replayAnimation(entry.target);
					}
				});
			},
			{
				threshold: 0.2,
			},
		);

		blocks.forEach((block) => {
			observer.observe(block);
		});
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initObserver);
	} else {
		initObserver();
	}
})();
