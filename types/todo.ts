export type TodoId = string

export interface TodoItemModel {
	id: TodoId
	text: string
	done: boolean
	badge: string
}
