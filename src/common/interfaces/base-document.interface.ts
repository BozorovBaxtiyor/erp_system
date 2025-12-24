import { DocumentStatus } from '../constants';
import { AuditFields } from './audit-fields.interface';

export interface BaseDocument extends AuditFields {
  _id?: string;
  documentNumber: string;
  status: DocumentStatus;
  notes?: string;
}
