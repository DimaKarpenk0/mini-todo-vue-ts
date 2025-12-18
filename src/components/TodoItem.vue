<template>
	<li class="todo-item" :class="{ 'todo-item--done': modelValue.done }">
		<div class="todo-item__left">
			<input
				class="todo-item__check"
				type="checkbox"
				:checked="modelValue.done"
				@change="toggle"
			/>
			<span class="todo-item__text">{{ modelValue.text }}</span>
			<span class="todo-item__badge">{{ modelValue.badge }}</span>
		</div>

		<button
			class="todo-item__del u-btn"
			type="button"
			@click="$emit('remove', modelValue.id)"
		>
			Удалить
		</button>
	</li>
</template>

<script setup lang="ts">
import type { TodoId, TodoItemModel } from '../../types/todo'

const props = defineProps<{ modelValue: TodoItemModel }>()

const emit = defineEmits<{
	(e: 'update:modelValue', value: TodoItemModel): void
	(e: 'remove', id: TodoId): void
}>()

function toggle(e: Event) {
	const checked = (e.target as HTMLInputElement).checked
	emit('update:modelValue', { ...props.modelValue, done: checked })
}
</script>

<style scoped lang="scss">
.todo-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: var(--gap);
	padding: 10px 12px;
	border: 1px solid var(--line);
	border-radius: 12px;
	margin-bottom: 10px;

	&__left {
		display: flex;
		align-items: center;
		gap: var(--gap);
	}

	&__badge {
		font-size: 12px;
		color: var(--muted);
	}

	&--done {
		opacity: 0.6;

		.todo-item__text {
			text-decoration: line-through;
		}
	}
}
</style>
