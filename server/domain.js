export const priorities=['Low','Medium','High','Critical'];
export const statuses=['Open','Investigating','Resolved'];
export const services=['Compute','Database','Network','Storage','Application'];
export const targets={Low:1440,Medium:480,High:120,Critical:30};
export function validate(input={}) {
 if(!input || typeof input!=='object' || Array.isArray(input)) throw new Error('Expected an incident object');
 const {title,description,priority,status,service}=input;
 if(typeof title!=='string'||title.trim().length<5||title.trim().length>100) throw new Error('Title must contain 5–100 characters');
 if(typeof description!=='string'||description.trim().length<10||description.trim().length>2000) throw new Error('Description must contain 10–2000 characters');
 if(!priorities.includes(priority)||!statuses.includes(status)||!services.includes(service)) throw new Error('Invalid priority, status or service');
 return {title:title.trim(),description:description.trim(),priority,status,service};
}
export function deadline(incident){return new Date(new Date(incident.createdAt).getTime()+targets[incident.priority]*60000)}
export function breached(incident,now=Date.now()){return new Date(incident.resolvedAt||now)>deadline(incident)}
