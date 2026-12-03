import { RequestStatus } from './purchaserequest.model';

// backend enum string ke roop mein aata/jaata hai
export type LeaveType = 'Casual' | 'Sick' | 'Earned' | 'Unpaid';

export const LEAVE_TYPES: LeaveType[] = ['Casual', 'Sick', 'Earned', 'Unpaid'];

// GET api/LeaveRequest/{id} aur search ke items
export interface LeaveRequestModel {
    id : number;
    leaveType : LeaveType;
    fromDate : string;      // sirf date (bina Z ke)
    toDate : string;
    days : number;          // dono din gine jaate hain
    reason : string;
    status : RequestStatus;
    remarks? : string | null;
    createdByUserId : number;
    createdByName? : string | null;
    actionByUserId? : number | null;
    actionByName? : string | null;
    actionDate? : string | null;   // UTC (Z ke saath)
    createdDate : string;          // UTC (Z ke saath)
}

// POST api/LeaveRequest aur PUT api/LeaveRequest/{id} ki body
export interface LeaveRequestDTO {
    leaveType : LeaveType;
    fromDate : string;   // yyyy-MM-dd
    toDate : string;
    reason : string;
}

// GET api/LeaveRequest/balance?year= ka ek type
// quota/remaining null = is type ki koi limit nahi
export interface LeaveBalanceItem {
    leaveType : LeaveType;
    quota : number | null;
    approved : number;
    pending : number;
    remaining : number | null;
}

export interface LeaveBalance {
    year : number;
    balances : LeaveBalanceItem[];
}

// GET api/LeaveRequest/search ke query params
export interface LeaveFilter {
    status? : RequestStatus | '';
    leaveType? : LeaveType | '';
    fromDate? : string;
    toDate? : string;
    page : number;
    pageSize : number;
}
