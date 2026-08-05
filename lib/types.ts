export const projectStatuses = ['IDEA','RESEARCH','VALIDATION','PROTOTYPE','MVP','REVENUE','SCALE','ARCHIVED'] as const;
export type ProjectStatus = typeof projectStatuses[number];
export type UpdateType = 'research'|'validation'|'product'|'sales'|'milestone'|'decision'|'archive';
export interface ProjectUpdate { date: string; title: string; description?: string; type: UpdateType }
export interface ValidationMetric { label: string; value: string }
export interface Project { id:string; number:number; slug:string; name:string; shortDescription:string; description?:string; status:ProjectStatus; tags:string[]; category:string[]; featured?:boolean; ideaDate?:string; startDate?:string; problem?:string; insight?:string; hypothesis?:string; solution?:string; customer?:string; market?:string; businessModel?:string; validation?: string; validationMetrics?: ValidationMetric[]; currentStatus?:string; nextMilestone?:string; updates?:ProjectUpdate[]; relatedArticles?:string[]; isPublic:boolean; archiveReason?:string; year?:string }
export type ArticleCategory = 'AI'|'BUSINESS'|'STARTUPS'|'ENGINEERING'|'AUTOMATION'|'TECHNOLOGY'|'RESEARCH';
export interface ArticleMeta { slug:string; title:string; description:string; category:ArticleCategory; tags:string[]; publishedAt:string; updatedAt?:string; readingTime:string; featured?:boolean; relatedProjects?:string[]; cover?:string }
export interface Article extends ArticleMeta { content:string }
