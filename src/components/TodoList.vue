<template>
	<ul class="todo-list">
		<TodoItem
			v-for="item in items"
			:key="item.id"
			:model-value="item"
			@update:model-value="val => $emit('update', val)"
			@remove="id => $emit('remove', id)"
		/>
	</ul>
</template>

<script setup lang="ts">
import TodoItem from './TodoItem.vue'
import type { TodoId, TodoItemModel } from '../../types/todo'

defineProps<{ items: TodoItemModel[] }>()

defineEmits<{
	(e: 'update', value: TodoItemModel): void
	(e: 'remove', id: TodoId): void
}>()
</script>

<style scoped lang="scss">
.todo-list {
	list-style: none;
	padding: 0;
	margin: 12px 0 0;
}
</style>
