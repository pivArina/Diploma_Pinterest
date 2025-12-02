export class Storage {
    static getBoards() {
        const boards = localStorage.getItem('pinterest-boards');
        return boards ? JSON.parse(boards) : [];
    }

    static saveBoards(boards) {
        localStorage.setItem('pinterest-boards', JSON.stringify(boards));
    }

    static addBoard(board) {
        const boards = this.getBoards();
        boards.push(board);
        this.saveBoards(boards);
        return boards;
    }

    static getPins() {
        const pins = localStorage.getItem('pinterest-pins');
        return pins ? JSON.parse(pins) : [];
    }

    static savePins(pins) {
        localStorage.setItem('pinterest-pins', JSON.stringify(pins));
    }
}