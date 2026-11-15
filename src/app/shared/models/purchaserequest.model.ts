import{Department, Role, User} from './user.model';

export interface PurchaseRequestModel 
{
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
