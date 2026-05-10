import { isValidEmail, isValidPassword } from '@utils/validation';

describe('isValidEmail', () => {
  it('should_returnTrue_when_validEmail', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
  });

  it('should_returnTrue_when_emailWithSubdomain', () => {
    expect(isValidEmail('user@mail.example.co.uk')).toBe(true);
  });

  it('should_returnFalse_when_missingAtSign', () => {
    expect(isValidEmail('userexample.com')).toBe(false);
  });

  it('should_returnFalse_when_missingDomain', () => {
    expect(isValidEmail('user@')).toBe(false);
  });

  it('should_returnFalse_when_emptyString', () => {
    expect(isValidEmail('')).toBe(false);
  });

  it('should_returnFalse_when_missingTLD', () => {
    expect(isValidEmail('user@domain')).toBe(false);
  });

  it('should_returnFalse_when_hasSpaces', () => {
    expect(isValidEmail('user @example.com')).toBe(false);
  });

  it('should_returnTrue_when_emailWithPlusSign', () => {
    expect(isValidEmail('user+tag@example.com')).toBe(true);
  });
});

describe('isValidPassword', () => {
  it('should_returnTrue_when_passwordHas6Chars', () => {
    expect(isValidPassword('123456')).toBe(true);
  });

  it('should_returnTrue_when_passwordLongerThan6', () => {
    expect(isValidPassword('securepassword123')).toBe(true);
  });

  it('should_returnFalse_when_passwordHas5Chars', () => {
    expect(isValidPassword('12345')).toBe(false);
  });

  it('should_returnFalse_when_emptyString', () => {
    expect(isValidPassword('')).toBe(false);
  });

  it('should_returnFalse_when_singleChar', () => {
    expect(isValidPassword('a')).toBe(false);
  });
});
