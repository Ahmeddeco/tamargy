import { z } from 'zod';

export const UserScalarFieldEnumSchema = z.enum(['id','email','name','emailVerified','image','createdAt','updatedAt','role','banned','banReason','banExpires']);

export default UserScalarFieldEnumSchema;
