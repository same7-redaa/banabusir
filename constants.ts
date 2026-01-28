
import { DriverSchedule } from './types';

export const INITIAL_DATA: DriverSchedule[] = [
  { id: 1, name: 'محمد جدول', departureTime: '2:00', destination: 'موقف السلام', phone: '01067838121', days: 'يومياً' },
  { id: 2, name: 'هاني حندوق', departureTime: '2:00', destination: 'كلية الزراعة', phone: '01032178041', days: 'يومياً عدا الجمعة' },
  { id: 3, name: 'حماد عزيزة', departureTime: '3:30', destination: 'موقف السلام', phone: '01067539477', days: 'يومياً' },
  { id: 4, name: 'محمد حشاد', departureTime: '3:30', destination: 'موقف السلام', phone: '01010857609', days: 'يومياً عدا الجمعة' },
  { id: 5, name: 'عبادة مظهر', departureTime: '4:00', destination: 'موقف السلام', phone: '01007868350', days: 'يومياً عدا الجمعة' },
  { id: 6, name: 'السيد القصير', departureTime: '4:20', destination: 'المؤسسة', phone: '01005800779', days: 'يومياً عدا الجمعة' },
  { id: 7, name: 'نصر القصير', departureTime: '4:30', destination: 'رمسيس', phone: '01010666845', days: 'يومياً عدا الجمعة' },
  { id: 8, name: 'مصطفى الأعرج', departureTime: '4:30', destination: 'موقف السلام', phone: '01065079408', days: 'يومياً عدا الجمعة' },
  { id: 9, name: 'حمدي القصير', departureTime: '4:30', destination: 'موقف السلام', phone: '01224335356', days: 'يومياً عدا الجمعة' },
  { id: 10, name: 'محمد سمك', departureTime: '5:00', destination: 'المؤسسة', phone: '01017438482', days: 'يومياً عدا الجمعة' },
  { id: 11, name: 'محمد القصير', departureTime: '5:00', destination: 'المؤسسة', phone: '01064853140', days: 'يومياً عدا الجمعة' },
  { id: 12, name: 'البسيوني الجع أبو ندي', departureTime: '5:00', destination: 'موقف السلام', phone: '01061957538', days: 'يومياً' },
  { id: 13, name: 'محمد أبو عيطة', departureTime: '5:15', destination: 'رمسيس', phone: '01018665782', days: 'يومياً عدا الجمعة' },
  { id: 14, name: 'هاني القصير', departureTime: '5:30', destination: 'المؤسسة', phone: '01063509554', days: 'يومياً عدا الجمعة' },
  { id: 15, name: 'عبدة الرشيدي', departureTime: '6:00', destination: 'كلية الزراعة', phone: '01000668718', days: 'يومياً عدا الجمعة' },
  { id: 16, name: 'خالد لطفي', departureTime: '6:30', destination: 'المؤسسة', phone: '01063965410', days: 'يومياً عدا الجمعة' },
  { id: 17, name: 'طارق فخر الدين', departureTime: '7:00', destination: 'كلية الزراعة', phone: '01006297468', days: 'يومياً عدا الجمعة' },
];

export const DESTINATION_OPTIONS = [
  { label: 'الكل', value: 'ALL' },
  { label: 'السلام', value: 'موقف السلام' },
  { label: 'المؤسسة', value: 'المؤسسة' },
  { label: 'رمسيس', value: 'رمسيس' },
  { label: 'الزراعة', value: 'الزراعة' },
];
