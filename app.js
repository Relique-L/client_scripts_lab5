// Главный файл: состояние, обработчики и связывание логики.
import { products } from './data.js';
import {
    renderProducts,
    populateCategories,
    toggleEmptyMessage,
} from './ui.js';

const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const sortSelect = document.getElementById('sort');
const catalogEl = document.getElementById('catalog');
const emptyEl = document.getElementById('empty');

// состояние
const state = {
    query: '',
    category: 'all',
    sort: 'none'
};

// инициализация категорий
populateCategories(categorySelect, products);

// применение поиска, фильтра, сортировки (в таком порядке)
function getVisibleProducts() {
    let result = products;
    // поиск
    const query = state.query.trim().toLowerCase();
    if (query) {
        result = result.filter((p) => p.name.toLowerCase().includes(query));
    }
    // фильтр
    if (state.category !== 'all') {
        result = result.filter((p) => p.category === state.category);
    }
    // сортировка
    if (state.sort === 'asc') {
        result = [...result].sort((a, b) => a.price - b.price);
    } else if (state.sort === 'desc') {
        result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
}

// перерисовка каталога (и сообщения)
function update() {
    const items = getVisibleProducts();
    renderProducts(catalogEl, items);
    toggleEmptyMessage(emptyEl, items.length === 0);
}

// поиск, категория (фильтр), сортировка
searchInput.addEventListener('input', (e) => {
    state.query = e.target.value;
    update();
});

categorySelect.addEventListener('change', (e) => {
    state.category = e.target.value;
    update();
});

sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    update();
});

update();