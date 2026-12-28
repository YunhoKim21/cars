# 남은 일

2026-12-28에 게임 쪽에서 고친 목록이다. 끝난 줄은 지운다. 무엇을 먼저 할지와 차의 생김새를 바꾸는 것은 저장소의 주인이 정한다.

## 주인의 말을 기다리는 것

- **다음에 지을 차.** 게임에는 직접 짓고 이름을 붙인 차만 쓴다. 거리에 다니는 것은 열넷(세단 일곱, SUV 넷 가운데 둘은 전기차, 경차, 미니밴, 화물차)과 택시 넷이다. 우리 도로에서 아직 비는 것: 소형 SUV, 엔진을 단 중형 SUV, 승합차, 버스. 무엇을 어떤 이름으로 지을지는 주인이 정한다. 상표의 그림도 주인이 준다.
- **변형.** 이름 있는 열여섯 대(`old/`와 `dizytal/`이 아닌 것)는 아직 본모습이다(`changed`가 `[]`). 그릴, 앞등, 뒷등, 범퍼, 휠을 바꾸는 것은 주인이 손으로 한다. `make/parts.glb`를 Blender로 열어 고치면 `make.py … parts=<파일>`이 그것으로 다시 짓는다. **있던 차를 두고 다른 형을 하나 더 만들 때는** 새 폴더에 [이어 짓는다](domains/vehicles/_module/docs/variations.md): 바탕의 스크립트를 이어받아 다른 부품만 짓고, 똑같은 곳은 게임이 한 벌만 갖는다. 본은 `cars/dizytal/dotori-rally/`.
- **눈으로 볼 것.** 긴 등이 점이 아니라 띠로 번지는 것(`/cars/look?car=modern-grande`에서 밤과 제동등), 멀리 있는 차의 등이 낮에도 켜져 보이는 것. 둘 다 만들었고 주인의 확인이 남았다.
- **택시의 이름과 글자.** `science/5-taxi` `science/5-calltaxi` `modern/grande-taxi` `modern/grande-calltaxi`는 [파생 차](domains/vehicles/_module/docs/variations.md)의 본으로 만들었다. 지어낸 콜택시 이름 "디지털콜", 띠의 색, 흰색과 은색의 비율은 주인이 바꿀 수 있다. `about.json`을 고치고 `npm run vary -- cars/<제조사>/<차>`를 부르면 된다.
- **제조사의 폴더 이름.** `exodus` `odysseus` `bjorn` `dizytal`은 게임 쪽에서 고른 것이다.

## 아직 못 고친 것

- `old/light`: 미등의 면이 작아 낮에 150 m 밖에서 희미하다. 멀리서 보이는 밝기는 켜지는 면의 넓이를 따른다: 뒷등의 `tail` 면을 넓히면 된다.
- `old/light` `old/police`: 뒷문의 지붕선 조각이 앞문과 겹친다.
- `old/`의 `suv` `hatch` `van` `mpv` `light` `police`: GLB가 1.5 MB를 넘는다. 조금씩 고치기보다 `cars/exodus/x80/make/`를 본으로 새로 짓는 편이 낫다.
- `modern/grande`: 어두운 휠이 8 m쯤에서 뭉개져 보인다.
- `science/festa`: 미는 뒷문만 열면 실내가 어둡다. 관절로 움직이는 문은 "열린 문"의 빛을 받지 않는다. 게임 쪽이 할 일이다.
- `exodus/x80`: 뒷유리 너머로 어두운 조각 하나가 비친다.

## 다음에 할 만한 것

- 공개된 모델을 옮긴 차(`old/`)를 하나씩 새로 짓기: `cars/exodus/x80/make/`의 차례대로. 경찰차는 새로 짓지 않고 이름 있는 차의 파생 차로 만들 수 있다.
- 렌터카, 배달차, 학교 차: 파생 차로. 새로 구울 것이 없고 게임에서 쓰는 메모리도 한 대에 0.2 MB쯤이다.
- 등의 투명한 커버(`clear`)를 옮긴 차에도: 등의 속을 파서 만든 차에만 어울린다. 만드는 법은 [약속](domains/vehicles/_module/docs/contract.md)의 "등의 커버", 본은 `cars/bjorn/320/make/`.
- 엔진 소리는 2026-12-28에 모든 차를 `npm run engine`으로 통일했다(주인이 듣고 승인했다). 새 차도 `make/`의 스크립트가 아니라 `driving.motor`에 값을 적어 만든다. 옆 차와 비슷하게 들리면 `tail`과 `intake`를 바꾼다.
