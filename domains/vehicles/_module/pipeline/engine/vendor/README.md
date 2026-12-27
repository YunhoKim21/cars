# engine-sim

엔진의 가스와 피스톤을 한 걸음씩 풀어 소리를 내는 프로그램. 여기서는 만드는 쪽에서만 돈다. 게임과 화면은 이것을 부르지 않고 만들어진 소리 파일만 튼다.

| 파일 | 무엇 | 어디서 |
|---|---|---|
| `engine-sim.js`, `engine-sim.wasm` | [engine-sim](https://github.com/ange-yaghi/engine-sim) (AngeTheGreat, MIT, 커밋 85f7c3b)을 웹어셈블리로 지은 것 | [tesla-pi](https://github.com/elwinchia/tesla-pi) 커밋 `ae0c236e2b50c7ea620ae688877307b8a89ed63d` (BSD-3-Clause) |
| `library.json` | engine-sim의 엔진 글이 부르는 기본 글(`es/…`) | engine-sim |
| `ir-engine.wav`, `ir-exhaust.wav` | 엔진룸과 배기의 울림 | engine-sim에 들어 있는 울림 가운데 둘 |

- 고치지 않은 그대로다. 두 조건의 원문은 `LICENSE.txt`에 있다. 옮길 때 함께 둔다.
- 엔진의 글은 우리가 값에서 짓는다. 남의 엔진 정의는 쓰지 않는다.
