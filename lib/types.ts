export type Role='supreme_admin'|'member';export type Rank='VATO'|'CABRON'|'OG';export type MemberStatus='active'|'inactive'|'suspended'|'archived';export type TaskStatus='draft'|'active'|'closed'|'archived';export type StashStatus='OK'|'Low Stock'|'Critical'|'Empty';
export type User={uid:string;email:string;username:string;role:Role;memberId?:string;createdAt:string;lastLoginAt:string;active:boolean};
export type Member={id:string;rpNickname:string;discordUsername:string;avatarUrl?:string;rank:Rank;status:MemberStatus;joinedAt:string;notes:string;userId?:string;createdAt:string;updatedAt:string;createdBy:string;progress:number;lastActivity:string};
export type WeeklyTask={id:string;title:string;description:string;startDate:string;endDate:string;status:TaskStatus;maxPoints:number;requirements:string[];createdAt:string;createdBy:string;updatedAt:string};
export type TaskProgress={id:string;taskId:string;memberId:string;progressPercent:number;points:number;status:'Neînceput'|'În progres'|'Complet'|'Restant';checklist:{label:string;done:boolean}[];adminNote:string;updatedAt:string;updatedBy:string};
export type StashItem={id:string;name:string;category:string;quantity:number;unit:string;status:StashStatus;lowStockThreshold:number;notes:string;updatedAt:string;updatedBy:string};
export type Rule={id:string;chapter:string;title:string;content:string[];order:number;updatedAt:string;updatedBy:string};
export type ActivityLog={id:string;type:string;description:string;entityType:string;entityId:string;createdAt:string;createdBy:string;metadata?:Record<string,string>};
