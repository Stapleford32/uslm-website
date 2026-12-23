/* Brian and Bob Ltd: the picture viewer for "From the game" on /uslm/.
   Our own small script: no libraries, no cookies, nothing stored, nothing sent.
   Without it, each picture is a plain link to its big version. */
(function () {
	"use strict";

	if (typeof HTMLDialogElement !== "function") {
		return;
	}
	var links = Array.prototype.slice.call(document.querySelectorAll(".shots a.shot-link"));
	if (links.length === 0) {
		return;
	}

	var items = links.map(function (link) {
		var thumb = link.querySelector("img");
		var caption = link.closest("figure").querySelector("figcaption");
		return {
			link: link,
			big: link.getAttribute("href"),
			thumb: thumb,
			alt: thumb ? thumb.getAttribute("alt") : "",
			caption: caption ? caption.textContent.trim() : ""
		};
	});

	function make(tag, className, text) {
		var el = document.createElement(tag);
		if (className) {
			el.className = className;
		}
		if (text) {
			el.textContent = text;
		}
		return el;
	}

	function button(className, label, text) {
		var b = make("button", "viewer-btn " + className, text);
		b.type = "button";
		b.setAttribute("aria-label", label);
		return b;
	}

	// The viewer: a modal dialog, so focus stays inside it and the page behind can't be reached.
	var dialog = make("dialog", "viewer");
	dialog.setAttribute("aria-label", "Pictures from the game");
	var closeBtn = button("viewer-close", "Close", "\u00D7");
	var figure = make("figure", "viewer-figure");
	var img = make("img", "viewer-img");
	img.width = 720;
	img.height = 1600;
	img.alt = "";
	var captionText = make("figcaption", "viewer-caption");
	captionText.setAttribute("aria-live", "polite");
	figure.appendChild(img);
	figure.appendChild(captionText);
	// Previous, "2 of 6", next: one row under the picture on a phone; on a wide screen the arrows sit at the sides.
	var bar = make("div", "viewer-bar");
	var prevBtn = button("viewer-prev", "Previous picture", "");
	var count = make("p", "viewer-count");
	count.setAttribute("aria-live", "polite");
	var nextBtn = button("viewer-next", "Next picture", "");
	bar.appendChild(prevBtn);
	bar.appendChild(count);
	bar.appendChild(nextBtn);
	dialog.appendChild(closeBtn);
	dialog.appendChild(figure);
	dialog.appendChild(bar);
	document.body.appendChild(dialog);

	var index = 0;

	function show(i) {
		index = (i + items.length) % items.length;
		var item = items[index];
		var wanted = index;
		// The small picture first (usually already loaded), then the big one once it arrives.
		img.src = item.thumb ? (item.thumb.currentSrc || item.thumb.src) : item.big;
		img.alt = item.alt;
		captionText.textContent = item.caption;
		count.textContent = (index + 1) + " of " + items.length;
		var big = new Image();
		big.onload = function () {
			if (wanted === index && dialog.open) {
				img.src = item.big;
			}
		};
		big.src = item.big;
	}

	function open(i) {
		show(i);
		document.documentElement.classList.add("viewer-open");
		dialog.showModal();
		closeBtn.focus();
	}

	dialog.addEventListener("close", function () {
		document.documentElement.classList.remove("viewer-open");
		// Back to the picture that was showing, in the page.
		items[index].link.focus();
	});

	links.forEach(function (link, i) {
		link.setAttribute("aria-haspopup", "dialog");
		link.addEventListener("click", function (e) {
			if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) {
				return;
			}
			e.preventDefault();
			open(i);
		});
	});

	closeBtn.addEventListener("click", function () { dialog.close(); });
	prevBtn.addEventListener("click", function () { show(index - 1); });
	nextBtn.addEventListener("click", function () { show(index + 1); });

	dialog.addEventListener("keydown", function (e) {
		if (e.key === "ArrowLeft") {
			e.preventDefault();
			show(index - 1);
		} else if (e.key === "ArrowRight") {
			e.preventDefault();
			show(index + 1);
		}
	});

	// Swiping on a phone: left for the next picture, right for the one before.
	var start = null;
	var swiped = false;
	dialog.addEventListener("pointerdown", function (e) {
		if (e.pointerType === "mouse") {
			return;
		}
		start = e.isPrimary ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null;
	});
	dialog.addEventListener("pointercancel", function () { start = null; });
	dialog.addEventListener("pointerup", function (e) {
		if (!start || e.pointerId !== start.id) {
			return;
		}
		var dx = e.clientX - start.x;
		var dy = e.clientY - start.y;
		start = null;
		if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
			swiped = true;
			window.setTimeout(function () { swiped = false; }, 400);
			show(index + (dx < 0 ? 1 : -1));
		}
	});

	// A tap or click outside the picture, its caption and the buttons closes the viewer.
	dialog.addEventListener("click", function (e) {
		if (swiped) {
			return;
		}
		if (e.target.closest(".viewer-img, .viewer-caption, .viewer-count, .viewer-btn")) {
			return;
		}
		dialog.close();
	});
}());
