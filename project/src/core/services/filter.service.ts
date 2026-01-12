import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface FilterState {
  startDate: Date;
  endDate: Date;
  storeId: string | null;
  channel: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  private getFirstDayOfMonth(): Date {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  }

  private getToday(): Date {
    return new Date();
  }

  private initialState: FilterState = {
    startDate: this.getFirstDayOfMonth(),
    endDate: this.getToday(),
    storeId: null,
    channel: null
  };

  private filterSubject = new BehaviorSubject<FilterState>(this.initialState);

  filters$ = this.filterSubject.asObservable();

  constructor() {}

  updateFilters(filters: Partial<FilterState>): void {
    const currentFilters = this.filterSubject.value;
    this.filterSubject.next({
      ...currentFilters,
      ...filters
    });
  }

  getFilters(): FilterState {
    return this.filterSubject.value;
  }
}
