<template>
	<div class="app-modal" v-show="open" @click.self="$emit('close')">
		<div class="app-modal__box">
			<div class="app-modal__head">
				<h2 class="app-modal__title">{{ title }}</h2>
				<button class="u-btn" type="button" @click="$emit('close')">
					Закрыть
				</button>
			</div>

			<div class="app-modal__body">
				<slot />
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
defineProps<{ open: boolean; title: string }>()
defineEmits<{ (e: 'close'): void }>()
</script>

<style scoped lang="scss">
.app-modal {
	position: fixed;
	inset: 0;
	background: rgba(0, 0, 0, 0.55);
	padding: 16px;
	display: flex;
	justify-content: center;
	align-items: flex-start;

	&__box {
		width: 100%;
		max-width: 560px;
		margin-top: 80px;
		background: var(--card);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		padding: 14px;
	}

	&__head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--gap);
	}

	&__title {
		margin: 0;
		font-size: 18px;
	}

	&__body {
		margin-top: 10px;
		color: var(--muted);
	}
}
</style>
