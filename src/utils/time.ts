export const DAYS: Day[] = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
export const PERIODS: Period[] = ['morning','afternoon','evening']


export function dayLabel(d: Day){
	const map: Record<Day,string> = {Mon:'Lun',Tue:'Mar',Wed:'Mié',Thu:'Jue',Fri:'Vie',Sat:'Sáb',Sun:'Dom'}
	return map[d]
}


export function periodLabel(p: Period){
	return p==='morning'?'Mañana':p==='afternoon'?'Tarde':'Noche'
}
