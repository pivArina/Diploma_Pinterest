export class Modal {
    constructor() {
        this.element = this.createModal();
        this.onSubmit = null;
    }

    createModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = 'create-board-modal';
        modal.innerHTML = `
            <div class="modal__content">
                <div class="modal__header">
                    <h2 class="modal__title">Создать доску</h2>
                    <button class="modal__close">&times;</button>
                </div>
                <form class="modal__form" id="create-board-form">
                    <input type="text" class="modal__input" placeholder="Название доски" required>
                    <button type="submit" class="modal__button">Создать</button>
                </form>
            </div>
        `;

        modal.querySelector('.modal__close').addEventListener('click', () => {
            this.hide();
        });

        modal.querySelector('#create-board-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const input = modal.querySelector('.modal__input');
            const title = input.value.trim();
            
            if (title && this.onSubmit) {
                this.onSubmit(title);
                input.value = '';
                this.hide();
            }
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hide();
            }
        });

        return modal;
    }

    show() {
        this.element.classList.add('modal--active');
    }

    hide() {
        this.element.classList.remove('modal--active');
    }

    getElement() {
        return this.element;
    }

    setOnSubmit(callback) {
        this.onSubmit = callback;
    }
}