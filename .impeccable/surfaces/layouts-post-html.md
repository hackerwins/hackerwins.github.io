---
version: 1
slug: "layouts-post-html"
primary_target: "_layouts/post.html"
related_targets: ["_layouts/home.html","_layouts/tag_page.html","_layouts/tags.html","_layouts/page.html","assets/main.css"]
---

# 블로그 전체 화면

Mode: read. 대상: 검색으로 온 한국어 개발자. 할 일: 글 하나를 읽고 이어서 읽을 글을 찾는다.

## Direction contract

- **THESIS:** 블로그는 글쓰기의 space-time diagram이다. 주제는 세로 시간선, 글은 그 위의 사건, 연결선은 실제로 쓴 순서다. 카드 목록과 페이지 번호를 거부한다.
- **OWN-WORLD:** 짙은 갈색 바탕(#1c1610), 밝은 잉크(#fffaf0) 시간선, 주황(#e08a3a) 점과 연결선, 지금 위치에만 쓰는 연두(#a0c078) 점. 서체는 Gothic A1 하나.
- **STORY:** 독자는 이 글이 어느 주제에 있고 앞뒤로 무엇이 있는지 본 뒤, 본문을 읽고 같은 주제의 다음 글로 간다.
- **FIRST VIEWPORT:** 글 화면은 왼쪽 360px에 다섯 주제의 시간선과 앞뒤 글, 오른쪽에 큰 제목, 날짜, 본문이 온다. 홈은 시간선이 글 목록 자체를 관통하고 최신 글 제목이 가장 크다.
- **FORM:** 분산 시스템 논문의 space-time diagram. 후보 목록 1번, 사용자가 pick 카드로 선택. seed:3123cb89d70d0f04
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature: 목록에서 글을 누르면 그 점이 글 화면의 현재 위치 점으로 이동한다(cross-document view transition).
Decided: Tale 테마 의존과 페이지 나누기를 제거한다.
