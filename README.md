# 🪙 포인트 내역 조회가 가능한 간단한 앱 만들기

**기능 요구사항:**

- 로그인 화면 (더미 계정으로 로그인 가능)
- 적립 내역 리스트 표시
- 포인트 적립 버튼 (더미 데이터로 반영)
- 서버 API는 직접 제작 or Mock 데이터 사용 가능

---

## 📱 주요 기능

🔐 인증 및 사용자 관리

- `useAuth` 훅을 통해 로그인 및 로그아웃 로직 관리

- `Jotai`를 이용한 임시 로그인 상태 관리

💰 포인트 내역 관리

- `usePointHistory` 훅을 통한 포인트 내역 상태 관리

- 더미(Mock) 데이터 기반 포인트 적립 기능 구현

- `SectionList를` 활용해 날짜별 포인트 내역 표시

- 포인트 적립 버튼 클릭 시 즉시 반영되는 로직 구현

🧭 네비게이션 구조

- AuthStack: 로그인, 회원가입 등 인증 관련 화면 관리

- MainStack: 포인트 내역, 포인트 상세 화면 등 주요 기능 화면 관리

- NavigationProvider를 통해 전체 네비게이션 상태 관리

🧩 UI 컴포넌트

재사용 가능한 공통 컴포넌트:

- `Button`, `Input`, `Screen`, `Text` 등

- 날짜 포맷 등 유틸 함수 분리로 유지보수성 향상

---

## 🚀 실행 방법

**의존성 설치**

```
npm install
```

**iOS**

```
npx pod-install ios
npm run ios
```

**Android**

```
npm run android
```

---

## 폴더 구조

> 이 구조는 `Feature-Sliced Design` 을 따릅니다.

`entities/ — 핵심 엔티티(도메인 단위 모델)`

- 사용자, 포인트, 상품 등 비즈니스의 핵심 단위(Entity) 를 다루는 곳
- 앱의 상태와 데이터 중심 로직

`shared/ — 공통 UI & 유틸리티 모듈`

- 전역적으로 재사용 가능한 UI 컴포넌트, 함수, 라이브러리 설정

`app/ — 앱 전반의 초기화 및 Provider 관리`

- 전역적인 앱 설정, Provider, 네비게이션 설정

`screens/ — 개별 화면 (Page 단위 UI)`
실제 사용자가 보는 페이지 단위로 구성된 UI

`navigations/ - Stack, Tabs 단위 UI`

- react-navigation stack, tabs 단위로 구성

> 보통 FSD 패턴에서 widgets도 사용하나 앱의 구조상 UI 복잡도가 높지 않아 사용하지 않았습니다. 사실 평소에도 widgets은 잘 사용 안하는 편입니다.

> 또한, 데이터 중심의 entities와 기능 중심의 features 의 경계가 초기 MVP단계에서는 모호한 면이 있습니다. entities/auth/useAuth에서 로그인 기능을 함께 하고있습니다. 추후 회원가입, 토큰 리프레시 등 별도 인증 행위가 추가될 경우 분리 예정
