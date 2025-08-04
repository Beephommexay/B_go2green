import { IPagination } from "./pagination.interface";
export interface IPaginationResponse<T>{
    data: T[];
    pagination: IPagination
}