
export interface DriverSchedule {
  id: number;
  name: string;
  departureTime: string;
  destination: string;
  phone: string;
  days: string;
}

export enum DestinationFilter {
  ALL = 'الكل',
  SALAM = 'موقف السلام',
  MOUASASA = 'المؤسسة',
  RAMSES = 'رمسيس',
  ZERAA = 'الزراعة'
}
