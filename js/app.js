const { createApp, ref, computed } = Vue;

const App = {
    setup() {
        const isLoggedIn = ref(false);
        const currentUser = ref(null);
        const loginForm = ref({ email: '', password: '' });
        const loginError = ref('');
        const isLoggingIn = ref(false);
        const currentRoute = ref('/dashboard');
        const sidebarOpen = ref(true);
        const materials = ref([
            { id: 1, name: 'Деревянная доска', category: 'Пиломатериалы', unit: 'шт', stock: 15, minStock: 20, article: 'WD-001' },
            { id: 2, name: 'Металлический уголок', category: 'Металлопрокат', unit: 'м', stock: 8, minStock: 10, article: 'MA-002' },
            { id: 3, name: 'Краска акриловая', category: 'Лакокрасочные материалы', unit: 'л', stock: 25, minStock: 15, article: 'PA-003' },
            { id: 4, name: 'Саморезы 4x50', category: 'Крепеж', unit: 'упак', stock: 12, minStock: 20, article: 'SC-004' }
        ]);
        const materialSearch = ref('');
        const showAddMaterialModal = ref(false);
        const newMaterial = ref({
            name: '',
            category: 'Пиломатериалы',
            unit: 'шт',
            article: '',
            minStock: 0
        });
        const requests = ref([
            { id: 1, title: 'Заявка на материалы для стола', status: 'Отправлено', date: '20.01.2026' },
            { id: 2, title: 'Срочная заявка на крепеж', status: 'В обработке', date: '19.01.2026' }
        ]);
        const newRequest = ref({
            title: '',
            items: [{ materialId: null, quantity: 1 }]
        });
        const receipts = ref([
            { id: 1, supplier: 'ООО "Леспром"', number: 'Н-001', status: 'Проведен', date: '20.01.2026' },
            { id: 2, supplier: 'ИП Иванов', number: 'Н-002', status: 'Черновик', date: '18.01.2026' }
        ]);
        const newReceipt = ref({
            supplier: '',
            date: new Date().toISOString().split('T')[0],
            number: '',
            items: [{ materialId: null, quantity: 1, price: 0 }]
        });
        const categories = ref(['Пиломатериалы', 'Металлопрокат', 'Лакокрасочные материалы', 'Крепеж', 'Электрооборудование']);
        const units = ref(['шт', 'м', 'кг', 'л', 'упак']);
        const suppliers = ref(['ООО "Леспром"', 'ИП Иванов', 'АО "Металлург"', 'ООО "Краски+"']);

        const userInitials = computed(() => {
            if (!currentUser.value) return '';
            return currentUser.value.name.split(' ').map(n => n[0]).join('').toUpperCase();
        });

        const criticalMaterials = computed(() => {
            return materials.value.filter(m => m.stock <= m.minStock);
        });

        const pendingRequests = computed(() => {
            return requests.value.filter(r => r.status === 'Отправлено');
        });

        const filteredMaterials = computed(() => {
            return materials.value.filter(material => {
                const matchesSearch = material.name.toLowerCase().includes(materialSearch.value.toLowerCase()) ||
                    material.article.toLowerCase().includes(materialSearch.value.toLowerCase());
                return matchesSearch;
            });
        });

        const login = () => {
            loginError.value = '';
            isLoggingIn.value = true;
            if (!loginForm.value.email || !loginForm.value.password) {
                loginError.value = 'Пожалуйста, заполните все поля';
                isLoggingIn.value = false;
                return;
            }
            setTimeout(() => {
                currentUser.value = {
                    id: 1,
                    name: 'Иван Кладовщик',
                    email: loginForm.value.email,
                    role: 'storekeeper'
                };
                isLoggedIn.value = true;
                isLoggingIn.value = false;
            }, 100);
        };

        const logout = () => {
            isLoggedIn.value = false;
            currentUser.value = null;
            loginForm.value = { email: '', password: '' };
        };

        const navigate = (path) => {
            currentRoute.value = path;
        };

        const toggleSidebar = () => {
            sidebarOpen.value = !sidebarOpen.value;
        };

        const addMaterial = () => {
            if (!newMaterial.value.name || !newMaterial.value.article) {
                alert('Пожалуйста, заполните все обязательные поля');
                return;
            }
            const material = {
                id: Math.max(...materials.value.map(m => m.id), 0) + 1,
                ...newMaterial.value,
                stock: 0
            };
            materials.value.push(material);
            showAddMaterialModal.value = false;
            newMaterial.value = {
                name: '',
                category: 'Пиломатериалы',
                unit: 'шт',
                article: '',
                minStock: 0
            };
        };

        const addRequestItem = () => {
            newRequest.value.items.push({ materialId: null, quantity: 1 });
        };

        const saveRequest = (status) => {
            if (!newRequest.value.title) {
                alert('Пожалуйста, укажите заголовок заявки');
                return;
            }
            const request = {
                id: Math.max(...requests.value.map(r => r.id), 0) + 1,
                ...newRequest.value,
                status: status === 'sent' ? 'Отправлено' : 'Черновик',
                date: new Date().toISOString().split('T')[0]
            };
            requests.value.push(request);
            newRequest.value = { title: '', items: [{ materialId: null, quantity: 1 }] };
            navigate('/requests');
        };

        const addReceiptItem = () => {
            newReceipt.value.items.push({ materialId: null, quantity: 1, price: 0 });
        };

        const saveReceipt = (status) => {
            if (!newReceipt.value.supplier || !newReceipt.value.number) {
                alert('Пожалуйста, заполните поставщика и номер накладной');
                return;
            }
            const receipt = {
                id: Math.max(...receipts.value.map(r => r.id), 0) + 1,
                ...newReceipt.value,
                status: status === 'completed' ? 'Проведен' : 'Черновик'
            };
            receipts.value.push(receipt);
            newReceipt.value = {
                supplier: '',
                date: new Date().toISOString().split('T')[0],
                number: '',
                items: [{ materialId: null, quantity: 1, price: 0 }]
            };
            navigate('/receipts');
        };

        return {
            isLoggedIn,
            currentUser,
            loginForm,
            loginError,
            isLoggingIn,
            currentRoute,
            sidebarOpen,
            materials,
            materialSearch,
            showAddMaterialModal,
            newMaterial,
            requests,
            newRequest,
            receipts,
            newReceipt,
            categories,
            units,
            suppliers,
            userInitials,
            criticalMaterials,
            pendingRequests,
            filteredMaterials,
            login,
            logout,
            navigate,
            toggleSidebar,
            addMaterial,
            addRequestItem,
            saveRequest,
            addReceiptItem,
            saveReceipt
        };
    },

    template: `
    <!-- Login Page -->
    <div v-if="!isLoggedIn" class="login-container">
      <div class="login-form">
        <div class="logo">
          <i class="fas fa-warehouse"></i>
          <span>Склад Мастерской</span>
        </div>
        <h2 style="text-align: center; margin-bottom: 0.5rem; font-weight: 700; color: var(--dark);">Вход в систему</h2>
        <p style="text-align: center; color: var(--gray-400); margin-bottom: 1.5rem;">Введите учетные данные для доступа</p>
        <div v-if="loginError" class="alert alert-danger">
          <i class="fas fa-exclamation-circle"></i>
          <span>{{ loginError }}</span>
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input
            type="email"
            v-model="loginForm.email"
            class="form-control"
            placeholder="user@example.com"
            @keyup.enter="login"
          >
        </div>
        <div class="form-group">
          <label class="form-label">Пароль</label>
          <input
            type="password"
            v-model="loginForm.password"
            class="form-control"
            placeholder="••••••••"
            @keyup.enter="login"
          >
        </div>
        <button
          @click="login"
          class="btn btn-primary"
          :disabled="isLoggingIn"
        >
          <i class="fas fa-spinner fa-spin" v-if="isLoggingIn"></i>
          <span v-else>Войти в систему</span>
        </button>
      </div>
    </div>

    <!-- Main App -->
    <div v-else class="app-container">
      <!-- Sidebar -->
      <div :class="['sidebar', { 'collapsed': !sidebarOpen }]">
        <div class="sidebar-header">
          <div class="logo">
            <i class="fas fa-warehouse"></i>
            <span>Склад Мастерской</span>
          </div>
        </div>
        <nav class="nav-menu">
          <div
            class="nav-item"
            @click="navigate('/dashboard')"
            :class="{ 'active': currentRoute === '/dashboard' }"
          >
            <i class="fas fa-home"></i>
            <span>Дашборд</span>
          </div>
          <div
            class="nav-item"
            @click="navigate('/materials')"
            :class="{ 'active': currentRoute === '/materials' }"
          >
            <i class="fas fa-box"></i>
            <span>Материалы</span>
          </div>
          <div
            class="nav-item"
            @click="navigate('/requests')"
            :class="{ 'active': currentRoute === '/requests' }"
          >
            <i class="fas fa-clipboard-list"></i>
            <span>Заявки</span>
          </div>
          <div
            class="nav-item"
            @click="navigate('/receipts')"
            :class="{ 'active': currentRoute === '/receipts' }"
          >
            <i class="fas fa-file-invoice"></i>
            <span>Приход</span>
          </div>
          <div
            class="nav-item"
            @click="navigate('/help')"
            :class="{ 'active': currentRoute === '/help' }"
          >
            <i class="fas fa-question-circle"></i>
            <span>Справка</span>
          </div>
        </nav>
      </div>

      <!-- Main Content -->
      <div :class="['main-content', { 'sidebar-collapsed': !sidebarOpen }]">
        <header class="header">
          <button class="mobile-menu-btn" @click="toggleSidebar">
            <i class="fas fa-bars"></i>
          </button>
          <div class="user-menu" @click="logout">
            <div class="user-avatar">{{ userInitials }}</div>
            <span>{{ currentUser.name }}</span>
          </div>
        </header>

        <main class="page-content">
          <div v-if="currentRoute === '/dashboard'">
            <h1 class="page-title">Дашборд</h1>
            <div class="dashboard-grid">
              <div class="widget widget-warning">
                <div class="widget-header">
                  <div class="widget-title">Критические остатки</div>
                  <div class="widget-icon"><i class="fas fa-exclamation-triangle"></i></div>
                </div>
                <div class="widget-value">{{ criticalMaterials.length }}</div>
                <div class="widget-label">материалов ниже минимума</div>
              </div>
              <div class="widget widget-primary">
                <div class="widget-header">
                  <div class="widget-title">Необработанные заявки</div>
                  <div class="widget-icon"><i class="fas fa-clipboard-list"></i></div>
                </div>
                <div class="widget-value">{{ pendingRequests.length }}</div>
                <div class="widget-label">заявок ждут обработки</div>
              </div>
              <div class="widget widget-success">
                <div class="widget-header">
                  <div class="widget-title">Всего материалов</div>
                  <div class="widget-icon"><i class="fas fa-boxes"></i></div>
                </div>
                <div class="widget-value">{{ materials.length }}</div>
                <div class="widget-label">единиц в каталоге</div>
              </div>
            </div>
          </div>

          <div v-else-if="currentRoute === '/materials'">
            <h1 class="page-title">Материалы</h1>
            <div style="margin-bottom: 1.5rem; display: flex; gap: 1rem; flex-wrap: wrap;">
              <div style="flex: 1; min-width: 200px;">
                <input
                  type="text"
                  v-model="materialSearch"
                  class="form-control"
                  placeholder="Поиск по названию или артикулу..."
                >
              </div>
              <button @click="showAddMaterialModal = true" class="btn btn-primary" style="width: auto; padding: 0.75rem 1.5rem;">
                <i class="fas fa-plus"></i> Добавить
              </button>
            </div>
            <div v-if="filteredMaterials.length === 0" class="empty-state">
              <div class="empty-icon"><i class="fas fa-box-open"></i></div>
              <h3 class="empty-title">Материалы не найдены</h3>
              <p class="empty-text">По вашему запросу ничего не найдено.</p>
            </div>
            <div v-else style="background: white; border-radius: 0.75rem; overflow: hidden; box-shadow: var(--shadow);">
              <table style="width: 100%; border-collapse: collapse;">
                <thead>
                  <tr style="background-color: var(--gray-100);">
                    <th style="padding: 1rem; text-align: left; font-weight: 600; color: var(--secondary); font-size: 0.875rem;">Название</th>
                    <th style="padding: 1rem; text-align: left; font-weight: 600; color: var(--secondary); font-size: 0.875rem;">Категория</th>
                    <th style="padding: 1rem; text-align: left; font-weight: 600; color: var(--secondary); font-size: 0.875rem;">Остаток</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="material in filteredMaterials" :key="material.id" style="border-top: 1px solid var(--gray-200);">
                    <td style="padding: 1rem;">
                      <div style="font-weight: 600;">{{ material.name }}</div>
                      <div style="color: var(--gray-400); font-size: 0.875rem;">{{ material.article }}</div>
                    </td>
                    <td style="padding: 1rem;">{{ material.category }}</td>
                    <td style="padding: 1rem;">
                      <span :style="{ color: material.stock <= material.minStock ? 'var(--danger)' : 'inherit', fontWeight: material.stock <= material.minStock ? '600' : 'normal' }">
                        {{ material.stock }}
                      </span>
                      <i v-if="material.stock <= material.minStock" class="fas fa-exclamation-triangle" style="color: var(--warning); margin-left: 0.5rem;"></i>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div v-else-if="currentRoute === '/requests'">
            <h1 class="page-title">Заявки</h1>
            <button @click="navigate('/requests/new')" class="btn btn-primary" style="margin-bottom: 1.5rem; width: auto; padding: 0.75rem 1.5rem;">
              <i class="fas fa-plus"></i> Новая заявка
            </button>
            <div v-if="requests.length === 0" class="empty-state">
              <div class="empty-icon"><i class="fas fa-clipboard-list"></i></div>
              <h3 class="empty-title">Заявки отсутствуют</h3>
              <p class="empty-text">Создайте первую заявку на материалы.</p>
            </div>
            <div v-else style="background: white; border-radius: 0.75rem; overflow: hidden; box-shadow: var(--shadow);">
              <table style="width: 100%; border-collapse: collapse;">
                <thead>
                  <tr style="background-color: var(--gray-100);">
                    <th style="padding: 1rem; text-align: left; font-weight: 600; color: var(--secondary); font-size: 0.875rem;">Заголовок</th>
                    <th style="padding: 1rem; text-align: left; font-weight: 600; color: var(--secondary); font-size: 0.875rem;">Статус</th>
                    <th style="padding: 1rem; text-align: left; font-weight: 600; color: var(--secondary); font-size: 0.875rem;">Дата</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="request in requests" :key="request.id" style="border-top: 1px solid var(--gray-200);">
                    <td style="padding: 1rem; font-weight: 600;">{{ request.title }}</td>
                    <td style="padding: 1rem;">
                      <span :style="{
                        backgroundColor: request.status === 'Отправлено' ? 'rgba(245, 158, 11, 0.1)' :
                          request.status === 'В обработке' ? 'rgba(251, 191, 36, 0.1)' :
                          request.status === 'Выдано' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(100, 116, 139, 0.1)',
                        color: request.status === 'Отправлено' ? 'var(--warning)' :
                          request.status === 'В обработке' ? '#d97706' :
                          request.status === 'Выдано' ? 'var(--success)' : 'var(--secondary)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }">
                        {{ request.status }}
                      </span>
                    </td>
                    <td style="padding: 1rem;">{{ request.date }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div v-else-if="currentRoute === '/receipts'">
            <h1 class="page-title">Приход</h1>
            <button @click="navigate('/receipts/new')" class="btn btn-primary" style="margin-bottom: 1.5rem; width: auto; padding: 0.75rem 1.5rem;">
              <i class="fas fa-plus"></i> Новый приход
            </button>
            <div v-if="receipts.length === 0" class="empty-state">
              <div class="empty-icon"><i class="fas fa-file-invoice"></i></div>
              <h3 class="empty-title">Документы отсутствуют</h3>
              <p class="empty-text">Зарегистрируйте первый документ прихода.</p>
            </div>
            <div v-else style="background: white; border-radius: 0.75rem; overflow: hidden; box-shadow: var(--shadow);">
              <table style="width: 100%; border-collapse: collapse;">
                <thead>
                  <tr style="background-color: var(--gray-100);">
                    <th style="padding: 1rem; text-align: left; font-weight: 600; color: var(--secondary); font-size: 0.875rem;">Поставщик</th>
                    <th style="padding: 1rem; text-align: left; font-weight: 600; color: var(--secondary); font-size: 0.875rem;">Номер</th>
                    <th style="padding: 1rem; text-align: left; font-weight: 600; color: var(--secondary); font-size: 0.875rem;">Статус</th>
                    <th style="padding: 1rem; text-align: left; font-weight: 600; color: var(--secondary); font-size: 0.875rem;">Дата</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="receipt in receipts" :key="receipt.id" style="border-top: 1px solid var(--gray-200);">
                    <td style="padding: 1rem; font-weight: 600;">{{ receipt.supplier }}</td>
                    <td style="padding: 1rem;">{{ receipt.number }}</td>
                    <td style="padding: 1rem;">
                      <span :style="{
                        backgroundColor: receipt.status === 'Проведен' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(100, 116, 139, 0.1)',
                        color: receipt.status === 'Проведен' ? 'var(--success)' : 'var(--secondary)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }">
                        {{ receipt.status }}
                      </span>
                    </td>
                    <td style="padding: 1rem;">{{ receipt.date }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div v-else-if="currentRoute === '/requests/new'">
            <h1 class="page-title">Новая заявка</h1>
            <div style="background: white; border-radius: 0.75rem; padding: 1.5rem; box-shadow: var(--shadow);">
              <div class="form-group">
                <label class="form-label">Заголовок заявки</label>
                <input
                  type="text"
                  v-model="newRequest.title"
                  class="form-control"
                  placeholder="Например: Заявка на материалы для стола"
                >
              </div>
              <div class="form-group">
                <label class="form-label">Материалы</label>
                <div v-for="(item, index) in newRequest.items" :key="index" style="display: flex; gap: 0.5rem; margin-bottom: 0.5rem;">
                  <select v-model="item.materialId" class="form-control" style="flex: 2;">
                    <option value="">Выберите материал</option>
                    <option v-for="material in materials" :value="material.id">{{ material.name }}</option>
                  </select>
                  <input
                    type="number"
                    v-model="item.quantity"
                    class="form-control"
                    placeholder="Кол-во"
                    min="1"
                    style="flex: 1;"
                  >
                </div>
                <button @click="addRequestItem" class="btn btn-primary" style="width: auto; padding: 0.5rem 1rem; margin-top: 0.5rem;">
                  <i class="fas fa-plus"></i> Добавить материал
                </button>
              </div>
              <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                <button @click="saveRequest('draft')" class="btn btn-primary" style="flex: 1; background: var(--gray-300); color: var(--dark);">
                  Сохранить черновик
                </button>
                <button @click="saveRequest('sent')" class="btn btn-primary" style="flex: 1;">
                  Отправить заявку
                </button>
              </div>
            </div>
          </div>

          <div v-else-if="currentRoute === '/receipts/new'">
            <h1 class="page-title">Новый приход</h1>
            <div style="background: white; border-radius: 0.75rem; padding: 1.5rem; box-shadow: var(--shadow);">
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1.5rem;">
                <div class="form-group">
                  <label class="form-label">Поставщик</label>
                  <select v-model="newReceipt.supplier" class="form-control">
                    <option value="">Выберите поставщика</option>
                    <option v-for="supplier in suppliers" :value="supplier">{{ supplier }}</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Дата</label>
                  <input
                    type="date"
                    v-model="newReceipt.date"
                    class="form-control"
                  >
                </div>
                <div class="form-group">
                  <label class="form-label">Номер накладной</label>
                  <input
                    type="text"
                    v-model="newReceipt.number"
                    class="form-control"
                    placeholder="Например: Н-001"
                  >
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Позиции прихода</label>
                <div v-for="(item, index) in newReceipt.items" :key="index" style="display: flex; gap: 0.5rem; margin-bottom: 0.5rem;">
                  <select v-model="item.materialId" class="form-control" style="flex: 2;">
                    <option value="">Выберите материал</option>
                    <option v-for="material in materials" :value="material.id">{{ material.name }}</option>
                  </select>
                  <input
                    type="number"
                    v-model="item.quantity"
                    class="form-control"
                    placeholder="Кол-во"
                    min="1"
                    style="flex: 1;"
                  >
                  <input
                    type="number"
                    v-model="item.price"
                    class="form-control"
                    placeholder="Цена"
                    min="0"
                    step="0.01"
                    style="flex: 1;"
                  >
                </div>
                <button @click="addReceiptItem" class="btn btn-primary" style="width: auto; padding: 0.5rem 1rem; margin-top: 0.5rem;">
                  <i class="fas fa-plus"></i> Добавить позицию
                </button>
              </div>
              <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                <button @click="saveReceipt('draft')" class="btn btn-primary" style="flex: 1; background: var(--gray-300); color: var(--dark);">
                  Сохранить черновик
                </button>
                <button @click="saveReceipt('completed')" class="btn btn-primary" style="flex: 1;">
                  Провести приход
                </button>
              </div>
            </div>
          </div>

          <div v-else-if="currentRoute === '/help'">
            <h1 class="page-title">Справка</h1>
            <div style="background: white; border-radius: 0.75rem; padding: 1.5rem; box-shadow: var(--shadow);">
              <h2 style="font-size: 1.25rem; margin-bottom: 1rem; color: var(--dark);">Часто задаваемые вопросы</h2>
              <div style="margin-bottom: 1rem;">
                <h3 style="font-weight: 600; margin-bottom: 0.5rem;">Как создать заявку?</h3>
                <p style="color: var(--gray-400);">Перейдите в раздел "Заявки" и нажмите кнопку "Новая заявка". Заполните необходимые поля и отправьте заявку на рассмотрение кладовщику.</p>
              </div>
              <div style="margin-bottom: 1rem;">
                <h3 style="font-weight: 600; margin-bottom: 0.5rem;">Что делать, если не находит материал?</h3>
                <p style="color: var(--gray-400);">Проверьте правильность написания названия или артикула. Если материал отсутствует в каталоге, обратитесь к администратору для добавления нового материала.</p>
              </div>
              <div>
                <h3 style="font-weight: 600; margin-bottom: 0.5rem;">Как исправить ошибку в проведенном документе?</h3>
                <p style="color: var(--gray-400);">Проведенные документы нельзя редактировать напрямую. Обратитесь к администратору для создания корректирующего документа.</p>
              </div>
            </div>
          </div>

          <div v-else>
            <div class="empty-state">
              <div class="empty-icon"><i class="fas fa-exclamation-triangle"></i></div>
              <h3 class="empty-title">Страница не найдена</h3>
              <p class="empty-text">Вернитесь на дашборд</p>
              <button @click="navigate('/dashboard')" class="btn btn-primary" style="width: auto; padding: 0.75rem 1.5rem; margin-top: 1rem;">
                На главную
              </button>
            </div>
          </div>
        </main>
      </div>

      <!-- Add Material Modal -->
      <div v-if="showAddMaterialModal" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;" @click.self="showAddMaterialModal = false">
        <div style="background: white; border-radius: 0.75rem; width: 90%; max-width: 500px; max-height: 90vh; overflow-y: auto;">
          <div style="padding: 1.5rem; border-bottom: 1px solid var(--gray-200); display: flex; justify-content: space-between; align-items: center;">
            <h3 style="font-size: 1.25rem; font-weight: 600;">Добавить материал</h3>
            <button style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--gray-400);" @click="showAddMaterialModal = false">&times;</button>
          </div>
          <div style="padding: 1.5rem;">
            <div class="form-group">
              <label class="form-label">Название *</label>
              <input type="text" v-model="newMaterial.name" class="form-control" required>
            </div>
            <div class="form-group">
              <label class="form-label">Категория</label>
              <select v-model="newMaterial.category" class="form-control">
                <option v-for="category in categories" :value="category">{{ category }}</option>
              </select>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Ед. изм.</label>
                <select v-model="newMaterial.unit" class="form-control">
                  <option v-for="unit in units" :value="unit">{{ unit }}</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Артикул *</label>
                <input type="text" v-model="newMaterial.article" class="form-control" required>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Мин. остаток</label>
              <input type="number" v-model="newMaterial.minStock" class="form-control" min="0">
            </div>
          </div>
          <div style="padding: 1.5rem; border-top: 1px solid var(--gray-200); display: flex; justify-content: flex-end; gap: 1rem;">
            <button @click="showAddMaterialModal = false" class="btn btn-primary" style="background: var(--gray-300); color: var(--dark);">Отмена</button>
            <button @click="addMaterial" class="btn btn-primary">Добавить</button>
          </div>
        </div>
      </div>
    </div>
  `
};

createApp(App).mount('#app');