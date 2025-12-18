<template>
	<form class="todo-form u-row" @submit.prevent="submit">
		<input
			ref="inputRef"
			v-model.trim="text"
			class="todo-form__input u-input"
			placeholder="Например: купить молоко"
		/>
		<button class="todo-form__btn u-btn" type="submit">Добавить</button>
		<button
			class="todo-form__btn u-btn"
			type="button"
			:disabled="disableClear"
			@click="$emit('clear')"
		>
			Очистить
		</button>
	</form>
</template>

<script setup lang="ts">
import { nextTick, ref } from 'vue'

defineProps<{ disableClear: boolean }>()

const emit = defineEmits<{
	(e: 'add', text: string): void
	(e: 'clear'): void
}>()

const text = ref('')
const inputRef = ref<HTMLInputElement | null>(null)

function focus() {
	nextTick(() => inputRef.value?.focus())
}
defineExpose({ focus })

function submit() {
	const value = text.value.trim()
	if (!value) return

	emit('add', value)
	text.value = ''
	focus()
}
</script>

<style scoped lang="scss"></style>
