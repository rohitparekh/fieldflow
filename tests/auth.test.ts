import { describe, expect, it } from 'vitest';
import { findUser, validateSignup, type User } from '../src/lib/auth';

const user: User = { id: 'u1', name: 'Asha', email: 'asha@demo.test', phone: '', role: 'customer', passwordHash: 'h' };
const form = { name: 'Ravi', email: 'ravi@demo.test', password: 'secret12' };

describe('auth', () => {
  it('accepts a valid signup', () => expect(validateSignup(form, [user])).toBeNull());
  it('rejects bad input', () => {
    expect(validateSignup({ ...form, name: ' ' }, [])).toMatch(/name/i);
    expect(validateSignup({ ...form, email: 'ravi' }, [])).toMatch(/email/i);
    expect(validateSignup({ ...form, password: '123' }, [])).toMatch(/8/);
  });
  it('rejects a used email in any case', () => {
    expect(validateSignup({ ...form, email: ' ASHA@demo.test ' }, [user])).toMatch(/already/i);
  });
  it('finds a user by email in any case', () => expect(findUser([user], 'Asha@Demo.test ')?.id).toBe('u1'));
});
