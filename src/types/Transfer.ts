import { TransferCategory } from "../utils/enums";

export interface TransferRequest {
  toIban: string;
  amount: number;
  category: TransferCategory;
  description: string;
}

export interface TransferResponse {
  id: number;
  fromIban: string;
  toIban: string;
  amount: number;
  category: TransferCategory;
  description: string;
  createdAt: string;
}

export interface TransferParams {
  page: number;
  filters: TransferFilters;
}

export interface TransferRequestList {
  page: number;
  size: number;
  filters: TransferFilters;
}

export interface TransferFilters {
  minAmount?: number;
  maxAmount?: number;
  fromDate?: string;
  toDate?: string;
  category?: TransferCategory;
}
