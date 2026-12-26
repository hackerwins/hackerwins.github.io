---
name: hackerwins blog
description: 글쓰기를 space-time diagram으로 그린 개인 블로그
colors:
  ground: "#1c1610"
  ink: "#fffaf0"
  ink-soft: "#c9b9a2"
  edge: "#e08a3a"
  here: "#a0c078"
  wash: "#2b221a"
  hairline: "#4a3c2e"
  syntax-keyword: "#f4c95d"
  syntax-literal: "#f0a868"
  syntax-name: "#9fcfc4"
  board: "#5c3410"
typography:
  display:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "clamp(2.25rem, 1.3rem + 3.6vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
  mono:
    fontFamily: "Menlo, Consolas, Courier New, monospace"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: "0px"
  dot: "50%"
spacing:
  rail: "360px"
  column: "680px"
  gap: "72px"
  pad: "1.25rem"
  lead-pad: "2.5rem"
components:
  dot:
    backgroundColor: "{colors.edge}"
    rounded: "{rounded.dot}"
    size: "18px"
  dot-hover:
    backgroundColor: "{colors.here}"
  dot-here:
    backgroundColor: "{colors.here}"
    rounded: "{rounded.dot}"
    size: "28px"
  event-title:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  event-title-lead:
    textColor: "{colors.ink}"
    typography: "{typography.display}"
  tip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "0.375rem 0.75rem"
  code-block:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "1.25rem 1.5rem"
---

# Design System: hackerwins blog

## Overview

**Creative North Star: "글쓰기의 space-time diagram"**

분산 시스템 논문의 그림을 블로그 구조로 쓴다. 주제는 세로 시간선, 글은 그 위의 점, 연결선은 글을 쓴 순서다. 그림은 장식이 아니라 글 목록이자 내비게이션이다.

짙은 갈색 바탕에 밝은 선과 주황 점만 두고, 연두는 독자의 위치를 알린다. 글 목록은 카드로 묶지 않고 페이지로 나누지 않는다. 시간선 하나가 첫 글부터 마지막 글까지 이어진다.

**Key Characteristics:**

- 시간선 다섯 개가 홈, 태그별 목록, 글 화면에서 같은 순서로 나온다.
- 점의 높이가 글 제목의 높이와 같다.
- 그림자와 둥근 상자가 없고, 둥근 것은 점뿐이다.
- 큰 제목과 넓은 여백으로 위계를 만든다.

## Colors

짙은 갈색 바탕에 밝은 선으로 그린 도식이고, 주황과 연두에는 각각 정해진 뜻이 있다. 값은 모두 `assets/main.css`의 `:root`에 있다. 기기 설정과 관계없이 다크 화면 하나만 쓴다. 바탕, 잉크, 연결선, 현재 위치, 코드 키워드 색은 wafflebase.io의 CSS에서 가져왔다.

### Primary

- **연결선 주황** (`edge`, #e08a3a): 점, 연결선, 링크, 포커스 테두리, 선택 영역.

### Secondary

- **현재 위치 연두** (`here`, #a0c078): 지금 읽는 글의 점, 목차의 현재 절, 현재 메뉴의 밑줄, 주소로 지목된 주제의 점. 글로 가는 점은 hover와 키보드 포커스에서도 연두가 된다. 글자색으로는 쓰지 않는다.

### Neutral

- **바탕** (`ground`, #1c1610): 모든 화면의 배경.
- **잉크** (`ink`, #fffaf0): 본문, 제목, 시간선, 말풍선 배경. 밝은 색이며, 말풍선 글자는 `ground`다.
- **옅은 잉크** (`ink-soft`, #c9b9a2): 날짜, 글 수, 바닥글, 코드 주석.
- **물든 바탕** (`wash`, #2b221a): 코드, 인용, 접는 목차의 배경.
- **표 선** (`hairline`, #4a3c2e): 표의 행 구분선.
- **코드 색** (`syntax-keyword` #f4c95d, `syntax-literal` #f0a868, `syntax-name` #9fcfc4): 코드 강조에만 쓴다.
- **위젯 판** (`board`, #5c3410): Yorkie 조회수 판의 배경. 위젯은 `theme="dark"`로 고정한다.
- **그림 바탕** (흰색): 본문 그림에만 깐다. 투명한 PNG의 검은 선이 보이게 한다.

### Named Rules

**The 현재 위치 Rule.** 연두는 "지금 여기"를 뜻한다. 예외는 점의 hover와 포커스뿐이며, 강조나 장식에는 쓰지 않는다.

## Typography

**Display / Body Font:** Gothic A1 (Apple SD Gothic Neo, Malgun Gothic), 굵기 400, 700, 800
**Mono Font:** Menlo (Consolas, Courier New), 코드에만 사용

한 서체를 굵기와 크기로만 나눈다. 한글은 `word-break: keep-all`로 어절 단위로 줄을 바꾸고, 제목은 `text-wrap: balance`로 고르게 나눈다.

### Hierarchy

- **Display** (800, `clamp(2.25rem, 1.3rem + 3.6vw, 4.25rem)`, 1.15, -0.03em): 화면 제목과 홈의 최신 글 제목.
- **Headline** (800, 1.875rem, 1.3, -0.02em): 본문 h2와 목록의 연도. 본문 h2는 640px 이하에서 1.5rem.
- **Title** (700, 1.375rem, 1.4): 목록의 글 제목. 640px 이하와 관련 글에서는 1.125rem. 본문 h3도 같은 크기에 줄 높이 1.3이고 640px 이하에서 1.25rem.
- **Body** (400, 1.0625rem, 1.8): 본문. 폭은 최대 680px.
- **Label** (400 또는 700, 0.9375rem): 날짜, 주제 이름, 목차, 바닥글. 날짜와 글 수는 `tabular-nums`.

## Layout

왼쪽 시간선(`rail` 360px), 간격(`gap` 72px), 오른쪽 글(`column` 680px)의 두 칸이다. 전체 폭은 세 값의 합이고 좌우 여백은 `clamp(1.25rem, 5.5vw, 5rem)`이다. 시간선은 `rail`을 5등분한 칸의 가운데(10%, 30%, 50%, 70%, 90%)에 놓인다.

- **목록:** 글마다 한 행. 위아래 여백은 `pad` 1.25rem이고, 해가 바뀌면 5rem 높이의 연도 행을 더한다. 주제 이름은 화면 위에 고정된다.
- **글:** 왼쪽에 앞뒤 글 7편의 그림, 앞뒤 글 제목, 따라오는 목차가 있다.
- **1100px 이하:** `rail` 270px, `gap` 2.5rem. 글 화면은 한 칸이 되고 제목, 앞뒤 글 그림, 접는 목차, 본문 순서로 나온다. 그림은 바로 앞뒤 글까지만 남기고 글 제목을 옆에 보인다.
- **640px 이하:** `rail` 110px, `gap` 1rem. 시간선은 다섯 개를 유지하고 주제 이름을 세로로 쓴다.

### Named Rules

**The 점과 제목 Rule.** 점의 중심은 제목 첫 줄의 가운데와 같은 높이다. 행은 자기 점의 높이를 `--y`, 다음 행의 점 높이를 `--next-y`로 가진다. 제목 크기나 행 여백을 바꾸면 두 값의 계산식도 함께 맞춘다.

## Elevation & Depth

그림자가 없다. 깊이는 겹치는 순서로만 나타낸다. 시간선이 가장 뒤, 그 위에 연결선, 점, 말풍선 순서다. 코드와 인용은 `wash` 배경으로만 구분한다.

## Shapes

- 점은 완전한 원이다. 목록 18px, 현재 글 28px, 목차 12px이다. 1100px 이하에서 현재 글은 22px, 640px 이하에서 목록 점은 14px이다.
- 시간선은 2px 밝은 수직선, 연결선은 3px 주황 직선이다. 연결선은 행 높이에 맞춰 늘어나도 굵기가 같다(`non-scaling-stroke`).
- 말풍선, 코드, 인용, 댓글 위젯의 모서리는 모두 직각이다.

## Components

### 시간선 그림 (Signature)

`_includes/diagram.html`이 목록을, `_includes/lanes.html`이 한 행의 점과 연결선을 그린다. 시간선 다섯 개는 `_data/topics.yml`의 순서를 따른다. 글은 자기 태그를 포함하는 첫 주제에 놓이고, 맞는 주제가 없으면 마지막 주제에 놓인다. 관련 글은 같은 그림을 시간선 하나로 그린다.

**The 쓴 순서 Rule.** 연결선은 바로 이어서 쓴 두 글만 잇는다. 태그별 목록과 관련 글처럼 중간 글이 빠진 곳에서는 선을 긋지 않는다.

### 목록의 글

제목, 날짜, 주제가 한 링크다. hover에서 제목에 2px 밑줄이 생기고, hover와 포커스에서 점이 연두로 바뀌며 1.5배 커진다. 홈의 최신 글은 제목을 Display로 쓰고 발췌를 보인다. 지금 읽는 글은 링크가 아니며 점이 연두다.

### 함께 그리기

홈의 주제 이름 옆에 Yorkie 접속자 띠(`<yorkie-presence>`)가 있다. 방문자끼리 커서가 보이고, 연필을 누르면 `main` 위에 곧 사라지는 선을 그린다. 선과 커서는 방문자마다 위젯이 정한 색을 쓴다. 안내 문장은 1100px 이하와 터치 화면에서 숨긴다. 글 화면에는 넣지 않는다.

### 앞뒤 글 그림

각 행 전체가 링크다. hover와 포커스에서 점이 1.3배 커지고 밝은 말풍선에 제목이 나온다. 현재 글은 28px 연두 점이다.

### Navigation

메뉴는 700 굵기의 밝은 글자다. hover에서 밑줄이 생기고, 현재 메뉴에는 3px 연두 밑줄이 있다. 주제 이름은 hover에서 주황 글자와 밑줄로 바뀌며 태그 화면의 해당 주제로 간다.

### 목차

본문에 h2가 두 개 이상일 때 나온다. 2px 시간선 하나에 12px 점을 놓고, 현재 절은 700 굵기와 연두 점으로 표시한다. 1100px 이하에서는 `wash` 배경의 접는 목차가 된다.

### 태그 화면의 주제

주제마다 짧은 시간선 하나와 18px 점을 두고 태그와 글 수를 적는다. 주소의 `#`로 지목된 주제는 점이 연두로 바뀐다.

### 본문

링크는 주황색에 1px 밑줄이고 hover에서 2px가 된다. 표는 가로선만 쓰고 머리 행 아래는 2px 밝은 선이다. 넓은 코드, 표, 수식은 그 안에서 가로로 스크롤한다.

### 포커스와 움직임

- 포커스는 3px 주황 테두리(간격 3px)다.
- 목록에서 글을 누르면 그 점이 글 화면의 현재 위치 점으로 이동한다(View Transition 이름 `here`, 0.55s, `cubic-bezier(.16, 1, .3, 1)`).
- `prefers-reduced-motion`에서는 화면 전환과 transition을 끈다.

## Do's and Don'ts

### Do:

- **Do** 새 목록 화면은 `_includes/diagram.html`로 그린다.
- **Do** 주제를 바꿀 때는 `_data/topics.yml`만 고치고 다섯 개를 유지한다.
- **Do** 현재 위치는 `aria-current`로 표시하고 색을 거기에 연결한다.
- **Do** 좁은 화면에서도 시간선 다섯 개를 남긴다.

### Don't:

- **Don't** 이어서 쓰지 않은 글을 연결선으로 잇지 않는다.
- **Don't** 연두(`here`)를 버튼, 배지, 글자 강조에 쓰지 않는다.
- **Don't** 글 목록을 카드로 묶거나 페이지로 나누지 않는다.
- **Don't** 그림자나 둥근 모서리 상자를 더하지 않는다.
