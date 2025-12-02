export class Header {
    constructor() {
        this.element = this.createHeader();
    }

    createHeader() {
        const header = document.createElement('header');
        header.className = 'header';
        header.innerHTML = `
            <div class="header__container">
                <a href="#" class="header__logo">
                    <i class="fab fa-pinterest"></i>
                </a>
                
                <div class="header__search">
                    <input type="text" class="header__search-input" placeholder="Поиск">
                </div>
                
                <nav class="header__nav">
                    <div class="header__nav-item">
                        <i class="fas fa-home"></i>
                    </div>
                    <div class="header__nav-item">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="header__nav-item header__nav-item--primary" id="create-board-btn">
                        <i class="fas fa-plus"></i>
                    </div>
                </nav>
            </div>
        `;
        return header;
    }

    getElement() {
        return this.element;
    }
}