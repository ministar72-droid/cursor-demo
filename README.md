# cursor-demo

멤버 목록에서 이메일을 추출·검증하는 Node.js 유틸리티 모듈입니다.

## 사용법

```bash
npm test
```

```js
import { getValidEmails, uniqueValidEmails } from './src/email.js';

const members = [
  { name: 'Alice', email: 'alice@example.com' },
  { name: 'Bob', email: 'not-an-email' },
];

getValidEmails(members);       // ['alice@example.com']
uniqueValidEmails(members);    // ['alice@example.com']
```

## 모듈

| 파일 | 설명 |
|------|------|
| `src/validator.js` | RFC 5322 기반 `isValidEmail` 검증 |
| `src/email.js` | 멤버 배열에서 이메일 추출·필터링·중복 제거 |
| `docs/validator.md` | 검증 규칙 및 리팩터링 기준 문서 |

## 릴리스 노트

### v1.0.0

멤버 목록에서 RFC 5322 기준으로 이메일을 검증·추출하는 모듈과 테스트를 추가했습니다.

#### ✨ 기능

- **`validator.js`** — RFC 5322 정규식과 RFC 3696 길이 제한(로컬 파트 64자, 전체 254자)으로 `isValidEmail` 제공
- **`email.js`** — 멤버 배열에서 이메일 추출(`extractEmails`), 유효 이메일 필터링(`getValidEmails`), 중복 제거(`uniqueValidEmails`) 지원
- **`email.test.js`** — 추출·검증·중복 제거 시나리오를 `node:test`로 커버
- **`npm test`** — `node --test src/email.test.js` 실행 스크립트 추가

#### 🐛 버그 수정

- **`src/index.js`** — 문자열 리터럴이었던 `console.log` 호출을 실제 실행 코드로 수정

#### 🧹 기타

- **ES Module 전환** — `package.json`의 `"type"`을 `commonjs`에서 `module`로 변경
- **`docs/validator.md`** — `validator.js` API·검증 규칙·리팩터링 기준 문서 추가
