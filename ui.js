// список товаров в контейнере (очистка и добавление элементов)
export function renderProducts(container, items) {
    container.replaceChildren();
    const fragment = document.createDocumentFragment();
    for (const product of items) {
        // карточка товара
        const card = document.createElement('article');
        card.className = 'card';
        card.dataset.id = String(product.id);

        const title = document.createElement('h2');
        title.className = 'card__title';
        title.textContent = product.name;

        const category = document.createElement('p');
        category.className = 'card__category';
        category.textContent = product.category;

        const price = document.createElement('p');
        price.className = 'card__price';
        price.textContent = `${product.price} руб.`;
    
        card.append(title, category, price);
        fragment.append(card);
    }
    container.append(fragment);
}

// заполнение категорий
export function populateCategories(select, products) {
    const categories = [...new Set(products.map((p) => p.category))].sort();
    
    const allOption = document.createElement('option');
    allOption.value = 'all';
    allOption.textContent = 'Все категории';
    
    const fragment = document.createDocumentFragment();
    fragment.append(allOption);
    
    for (const category of categories) {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        fragment.append(option);
    }
    select.replaceChildren(fragment);
}

// показ / скрытие сообщения
export function toggleEmptyMessage(emptyEl, visible) {
    emptyEl.classList.toggle('hidden', !visible);
}