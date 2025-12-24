import { SetMetadata } from '@nestjs/common';

export const AUDIT_ENABLED = 'audit_enabled';

/**
 * Decorator to mark methods that should be audited
 */
export const Audit = () => SetMetadata(AUDIT_ENABLED, true);
