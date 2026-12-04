if (!document.documentElement.hasAttribute("data-learning-diagram-dialog-handler")) {
	document.documentElement.setAttribute("data-learning-diagram-dialog-handler", "");
	document.addEventListener("click", (event) => {
		const target = event.target;
		if (!(target instanceof Element)) return;
		const openButton = target.closest("[data-learning-diagram-open]");
		if (!(openButton instanceof HTMLButtonElement)) return;
		const dialogId = openButton.getAttribute("aria-controls");
		const dialog = dialogId ? document.getElementById(dialogId) : null;
		if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
	});
}
