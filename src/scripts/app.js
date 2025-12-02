import { Header } from '../components/Header/Header.js';
import { PinCard } from '../components/PinCard/PinCard.js';
import { BoardCard } from '../components/BoardCard/BoardCard.js';
import { Modal } from '../components/Modal/Modal.js';
import { Api } from './api.js';
import { Storage } from './storage.js';

class PinterestApp {
    constructor() {
        this.pins = [];
        this.boards = [];
        this.init();
    }

    async init() {
        this.header = new Header();
        this.modal = new Modal();
        

        document.body.insertBefore(this.header.getElement(), document.body.firstChild);
        document.body.appendChild(this.modal.getElement());


        await this.loadPins();
        this.loadBoards();

        this.setupEventListeners();
        

        this.renderPins();
        this.renderBoards();
    }

    async loadPins() {
        try {
            this.pins = await Api.getPins();
            Storage.savePins(this.pins);
        } catch (error) {
            console.error('Ошибка загрузки пинов:', error);
            this.pins = Storage.getPins();
        }
    }

    loadBoards() {
        this.boards = Storage.getBoards();
    }

    setupEventListeners() {
        document.getElementById('create-board-btn').addEventListener('click', () => {
            this.modal.show();
        });

        this.modal.setOnSubmit((title) => {
            this.createBoard(title);
        });
    }

    async createBoard(title) {
        try {
            const boardData = {
                title,
                createdAt: new Date().toISOString(),
                pinCount: 0,
                coverImages: []
            };

            const newBoard = await Api.createBoard(boardData);
            this.boards = Storage.addBoard(newBoard);
            this.renderBoards();
        } catch (error) {
            console.error('Ошибка создания доски:', error);
        }
    }

    renderPins() {
        const pinsContainer = document.getElementById('pins-container');
        pinsContainer.innerHTML = '';

        this.pins.forEach(pinData => {
            const pinCard = new PinCard(pinData);
            pinsContainer.appendChild(pinCard.getElement());
        });
    }

    renderBoards() {
        const boardsContainer = document.getElementById('boards-container');
        boardsContainer.innerHTML = '';

        if (this.boards.length === 0) {
            boardsContainer.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--light-text);">
                    <p>У вас пока нет досок. Создайте первую!</p>
                </div>
            `;
            return;
        }

        this.boards.forEach(boardData => {
            const boardCard = new BoardCard(boardData);
            boardsContainer.appendChild(boardCard.getElement());
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new PinterestApp();
});