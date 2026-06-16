// RFC 5322 이메일 패턴 (emailregex.com "RFC 5322 Official Standard")
// https://emailregex.com/ — atext·quoted-string·도메인·IP 리터럴 지원
// IP 옥텟: emailregex.com 원본의 [01]?[0-9][0-9]? 버그(999 등 허용) 수정
// 참고: WHATWG HTML5 type=email 은 단순화된 패턴 사용 (wilful violation of RFC 5322)
const RFC5322_EMAIL_REGEX = new RegExp(
  '^' +
    '(?:' +
    "[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*" +
    '|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*"' +
    ')@' +
    '(?:' +
    '(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?' +
    '|\\[(?:(?:(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])' +
    '|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\]' +
    ')$',
  'i',
);

const MAX_EMAIL_LENGTH = 254;
const MAX_LOCAL_PART_LENGTH = 64;

/**
 * 이메일 문자열이 RFC 5322 형식과 길이 제한을 만족하는지 검증한다.
 * @param {string} email - 검증할 이메일
 * @returns {boolean} 유효하면 true
 */
export function isValidEmail(email) {
  if (typeof email !== 'string') return false;

  const atIndex = email.lastIndexOf('@');
  if (atIndex <= 0 || atIndex > MAX_LOCAL_PART_LENGTH) return false;
  if (email.length > MAX_EMAIL_LENGTH) return false;

  return RFC5322_EMAIL_REGEX.test(email);
}
