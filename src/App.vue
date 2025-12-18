<template>
	<main class="u-container app">
		<h1 class="app__title">Mini Todo</h1>

		<section class="u-card app__card">
			<TodoForm
				ref="formRef"
				:disable-clear="items.length === 0"
				@add="addItem"
				@clear="clearAll"
			/>

			<div class="u-row u-row--space app__toolbar">
				<div class="u-pill">
					Всего: <b>{{ visibleCount }}</b>
				</div>
				<div class="u-pill">
					Выполнено: <b>{{ visibleDoneCount }}</b>
				</div>

				<input
					v-model.trim="query"
					class="u-input u-input--small app__search"
					placeholder="Поиск..."
				/>

				<button class="u-btn" type="button" @click="toggleTheme">
					{{ isLight ? 'Dark' : 'Light' }}
				</button>

				<button class="u-btn" type="button" @click="modalOpen = true">?</button>
			</div>

			<TodoList
				:items="filteredItems"
				@update="updateItem"
				@remove="removeItem"
			/>

			<div class="u-row app__bottom">
				<button
					class="u-btn"
					type="button"
					:disabled="loading"
					@click="loadExamples"
				>
					{{ loading ? 'Загрузка...' : 'Загрузить примеры' }}
				</button>
				<span class="u-status">{{ status }}</span>
			</div>
		</section>

		<AppModal :open="modalOpen" title="Подсказка" @close="modalOpen = false">
			<p class="app__hint">
				Во Vue мы не управляем DOM руками — мы меняем состояние, Vue сам
				обновляет интерфейс.
			</p>
		</AppModal>
	</main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { TodoId, TodoItemModel } from '../types/todo'
import AppModal from './components/AppModal.vue'
import TodoForm from './components/TodoForm.vue'
import TodoList from './components/TodoList.vue'

const STORAGE_KEY = 'mini_todo_vue_bem_scss_v1'

// состояние
const items = ref<TodoItemModel[]>([])
const query = ref('')
const loading = ref(false)
const status = ref('')
const modalOpen = ref(false)
const isLight = ref(false)

// ссылка на форму, чтобы фокусировать инпут
const formRef = ref<InstanceType<typeof TodoForm> | null>(null)

// вычисления (derived state)
const filteredItems = computed(() => {
	const q = query.value.toLowerCase()
	if (!q) return items.value
	return items.value.filter(i => i.text.toLowerCase().includes(q))
})

const visibleCount = computed(() => filteredItems.value.length)
const visibleDoneCount = computed(
	() => filteredItems.value.filter(i => i.done).length
)

function makeItem(text: string): TodoItemModel {
	const id = crypto.randomUUID
		? crypto.randomUUID()
		: String(Date.now() + Math.random())
	return { id, text, done: false, badge: 'new' }
}

// действия
function addItem(text: string) {
	items.value.unshift(makeItem(text))
}

function updateItem(updated: TodoItemModel) {
	items.value = items.value.map(i => (i.id === updated.id ? updated : i))
}

function removeItem(id: TodoId) {
	items.value = items.value.filter(i => i.id !== id)
}

function clearAll() {
	items.value = []
}

function applyTheme() {
	document.body.classList.toggle('theme--light', isLight.value)
}

function toggleTheme() {
	isLight.value = !isLight.value
	applyTheme()
}

async function loadExamples() {
	loading.value = true
	status.value = 'Загрузка...'
	await new Promise(r => setTimeout(r, 600))
	;['Сделать диплом', 'Купить йогурт', 'Проверить Nginx конфиг'].forEach(t => {
		items.value.unshift(makeItem(t))
	})

	status.value = 'Готово'
	loading.value = false
}

// localStorage
onMounted(() => {
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		if (raw) {
			const parsed = JSON.parse(raw) as {
				items?: TodoItemModel[]
				isLight?: boolean
			}
			if (parsed.items) items.value = parsed.items
			if (typeof parsed.isLight === 'boolean') isLight.value = parsed.isLight
		}
	} catch {}

	applyTheme()
	formRef.value?.focus()
})

watch(
	[items, isLight],
	() => {
		const payload = { items: items.value, isLight: isLight.value }
		localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
	},
	{ deep: true }
)
</script>

<style scoped lang="scss">
.app {
	&__title {
		margin: 0 0 12px;
		font-size: 28px;
	}

	&__bottom {
		margin-top: 12px;
	}

	&__hint {
		margin: 0;
	}
}
</style>
