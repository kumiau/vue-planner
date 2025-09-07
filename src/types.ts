export type Day = 'Mon'|'Tue'|'Wed'|'Thu'|'Fri'|'Sat'|'Sun'
export type Period = 'morning'|'afternoon'|'evening'


export interface Item {
	id: string
	title: string
	category?: string
	duration_min: number
	fixed?: boolean
	depends_on?: string[]
	energy?: 'baja'|'media'|'alta'
	location?: string | null
	checklist?: string[]
}


export interface Block {
	day: Day
	period: Period
	items: Item[]
}


export interface Habit {
	name: string
	when: Period | 'any'
	duration_min: number
	days: Day[]
}


export interface Constraint {
	type: 'event'
	title: string
	dow: Day
	start: string // HH:mm
	end: string // HH:mm
	location?: string
}


export interface Goal { name: string; hours: number; priority: number }


export interface PlannerState {
	week_start: string
	timezone: string
	blocks: Block[]
	habits: Habit[]
	goals: Goal[]
	hard_constraints: Constraint[]
	soft_prefs: Array<{ rule: string; days: Day[]; period: Period }>
	notes?: string
}
