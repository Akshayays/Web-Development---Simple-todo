document.addEventListener('DOMContentLoaded', () => {
	const form = document.getElementById('task-form');
	const input = document.getElementById('task-input');
	const list = document.getElementById('task-list');

	form.addEventListener('submit', (e) => {
		e.preventDefault();
		const text = input.value.trim();
		if (!text) return;
		addTask(text);
		input.value = '';
		input.focus();
	});

	// Delegation for clicks: toggle complete and remove
	list.addEventListener('click', (e) => {
		const btn = e.target.closest('button.remove-btn');
		if (btn) {
			const li = btn.closest('li.task-item');
			if (li) li.remove();
			return;
		}

		const textEl = e.target.closest('.task-text');
		if (textEl) {
			textEl.classList.toggle('completed');
		}
	});

	function addTask(text) {
		const li = document.createElement('li');
		li.className = 'task-item';

		const left = document.createElement('div');
		left.className = 'task-left';

		const span = document.createElement('span');
		span.className = 'task-text';
		span.textContent = text;

		left.appendChild(span);

		const remove = document.createElement('button');
		remove.className = 'remove-btn';
		remove.type = 'button';
		remove.textContent = 'Remove';

		li.appendChild(left);
		li.appendChild(remove);

		list.prepend(li);
	}
});
