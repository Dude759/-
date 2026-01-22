window.warehouseData = {
    currentUser: null,

    materials: [
        { id: 1, name: 'Деревянная доска', category: 'Пиломатериалы', unit: 'шт', stock: 15, minStock: 20, article: 'WD-001' },
        { id: 2, name: 'Металлический уголок', category: 'Металлопрокат', unit: 'м', stock: 8, minStock: 10, article: 'MA-002' },
        { id: 3, name: 'Краска акриловая', category: 'Лакокрасочные материалы', unit: 'л', stock: 25, minStock: 15, article: 'PA-003' },
        { id: 4, name: 'Саморезы 4x50', category: 'Крепеж', unit: 'упак', stock: 12, minStock: 20, article: 'SC-004' }
    ],

    requests: [
        { id: 1, title: 'Заявка на материалы для стола', status: 'Отправлено', date: '20.01.2026' },
        { id: 2, title: 'Срочная заявка на крепеж', status: 'В обработке', date: '19.01.2026' }
    ],

    receipts: [
        { id: 1, supplier: 'ООО "Леспром"', number: 'Н-001', status: 'Проведен', date: '20.01.2026' },
        { id: 2, supplier: 'ИП Иванов', number: 'Н-002', status: 'Черновик', date: '18.01.2026' }
    ],

    categories: ['Пиломатериалы', 'Металлопрокат', 'Лакокрасочные материалы', 'Крепеж', 'Электрооборудование'],
    units: ['шт', 'м', 'кг', 'л', 'упак'],
    suppliers: ['ООО "Леспром"', 'ИП Иванов', 'АО "Металлург"', 'ООО "Краски+"']
};