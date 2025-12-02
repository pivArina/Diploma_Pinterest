export class PinCard {
    constructor(pinData) {
        this.pinData = pinData;
        this.element = this.createPinCard();
    }

    createPinCard() {
        const pinCard = document.createElement('div');
        pinCard.className = 'pin-card';
        pinCard.innerHTML = `
            <img src="${this.pinData.image}" alt="${this.pinData.title}" class="pin-card__image">
            <div class="pin-card__overlay">
                <div class="pin-card__actions">
                    <div class="pin-card__action pin-card__action--save">
                        <i class="fas fa-plus"></i>
                    </div>
                    <div class="pin-card__action">
                        <i class="fas fa-upload"></i>
                    </div>
                </div>
                <div class="pin-card__info">
                    <div class="pin-card__title">${this.pinData.title}</div>
                    <div class="pin-card__author">
                        <img src="${this.pinData.avatar}" alt="${this.pinData.author}" class="pin-card__avatar">
                        ${this.pinData.author}
                    </div>
                </div>
            </div>
        `;
        return pinCard;
    }

    getElement() {
        return this.element;
    }
}