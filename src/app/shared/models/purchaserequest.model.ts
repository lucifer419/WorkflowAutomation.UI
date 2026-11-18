import{Department, Role, User} from './user.model';

export interface PurchaseRequestModel
{
    id? : number;
    createdDate? : string;
    createdByUserId? : number;
    status? : 'Pending' | 'Approved' | 'Rejected';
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
