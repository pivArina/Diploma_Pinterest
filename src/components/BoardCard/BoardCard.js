export class BoardCard {
    constructor(boardData) {
        this.boardData = boardData;
        this.element = this.createBoardCard();
    }

    createBoardCard() {
        const boardCard = document.createElement('div');
        boardCard.className = 'board-card';
        
        const coverHTML = this.boardData.coverImages && this.boardData.coverImages.length > 0 
            ? this.boardData.coverImages.map(img => 
                `<div class="board-card__cover-item" style="background-image: url(${img})"></div>`
              ).join('')
            : '<div class="board-card__cover-item"></div>'.repeat(4);
        
        boardCard.innerHTML = `
            <div class="board-card__cover">
                ${coverHTML}
            </div>
            <div class="board-card__info">
                <div class="board-card__title">${this.boardData.title}</div>
                <div class="board-card__count">${this.boardData.pinCount || 0} пинов</div>
            </div>
        `;
        return boardCard;
    }

    getElement() {
        return this.element;
    }
}