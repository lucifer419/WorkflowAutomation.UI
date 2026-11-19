import{Department, Role, User} from './user.model';

export type RequestStatus = 'Pending' | 'Approved' | 'Rejected' | 'Cancelled';

export interface PurchaseRequestModel
{
    id? : number;
    createdDate? : string;
    createdByUserId? : number;
    createdByName? : string | null;
    actionByName? : string | null;
    status? : RequestStatus;
    remarks? : string | null;
    actionByUserId? : number | null;
    actionDate? : string | null;
    name : string; 
    description : string;
    isactive : boolean; 
    user : User;
}


export interface CreateRequestModel{
    name : string;
    description : string;
    isActive : boolean;
}

// Backend PagedResult<T> (search endpoints)
export interface PagedResult<T> {
    items : T[];
    page : number;
    pageSize : number;
    totalCount : number;
    totalPages : number;
}

// Query params for GET api/PurchaseRequest/search
export interface RequestFilter {
    status? : RequestStatus | '';
    fromDate? : string;
    toDate? : string;
    name? : string;
    page : number;
    pageSize : number;
}

// Body for PUT api/PurchaseRequest/update/{id}
export interface UpdateRequestModel{
    name : string;
    description : string;
    isActive : boolean;
}

// GET api/AuditLog
export interface AuditLogModel {
    id : number;
    action : string;
    actorUserId? : number | null;
    entityType? : string | null;
    entityId? : number | null;
    details? : string | null;
    createdAt : string;
}
