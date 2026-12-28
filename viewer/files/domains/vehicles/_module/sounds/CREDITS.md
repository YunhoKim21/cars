# 차 소리의 출처

`runtime/sound.js`가 쓰는 녹음 42개 가운데 `road`와 `dirt`는 2026-12-24부터 쓰지 않는다. 노면과 바람 소리(`noise-*.ogg`)와 배기의 터짐(`pop-*.ogg`)은 우리가 계산으로 만든 것이라 출처가 없다(`pipeline/noises.mjs`, `pipeline/pops.mjs`, `core/sound/noise.js`). 지나가는 차의 세 소리(`pass-four.ogg`, `pass-three.ogg`, `pass-diesel.ogg`)와 녹음이 없는 차의 엔진 소리는 엔진의 값에서 계산했다(`pipeline/engine`). 음역마다의 크기는 실제 차를 녹음한 것 다섯(Freesound, CC0: 183654, 333320, 433584, 496171, 522221)에서 재기만 했고 그 녹음은 들어 있지 않다. 계산에 쓴 engine-sim(AngeTheGreat, MIT)은 만들 때만 돌고 게임에는 들어가지 않는다. 배포할 때 이 문서를 함께 둔다.

## 엔진: `i4-{es,ex}-*.ogg`

- 엔진룸(`es`)과 배기(`ex`)를 회전수 8단계(1000~6300 rpm)에서 가속(`on`)·감속(`off`)으로 나눈 반복음과 공회전.
- 출처: [tesla-pi](https://github.com/elwinchia/tesla-pi) 커밋 `ae0c236e2b50c7ea620ae688877307b8a89ed63d`, BSD-3-Clause. 저장소의 설명으로는 [engine-sim](https://github.com/ange-yaghi/engine-sim)(MIT)에 들어 있는 엔진 정의로 직접 렌더링한 소리다.
- 고회전형 4기통(정의 파일은 `05_honda_vtec.mr`로 짐작)이라 승용차보다 경쾌하게 들릴 수 있다. 다섯 차종이 함께 쓴다.

## 녹음: Freesound, 모두 CC0

페이지마다 라이선스를 확인했다. 원본은 Freesound의 고음질 미리듣기(ogg)이고 `pipeline/sounds.py`로 모노·음량 맞춤·반복 처리했다.

| 파일 | Freesound 번호 | 올린 이 | 쓴 구간 |
|---|---|---|---|
| `skid` | 71739 | audible-edge | 6~12초 |
| `road` | 237374 | squareal | 17~25초 |
| `dirt` | 637192 | kyles | 12~21초 |
| `horn` | 182474 | keweldog | 1.8~2.4초 |
| `crash` | 237375 | squareal | 0~3초 |
| `bump` | 332058 | qubodup | 전체 |
| `door` | 208695 | monotraum | 전체 |
| `start` | 50898 | RutgerMuller | 0~1.6초 |

## 라이선스 원문

### tesla-pi

```text
BSD 3-Clause License

Copyright (c) 2022 Marc Dubois (upstream: tesla-carplay)
Copyright (c) 2026 Tesla-Pi contributors

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors
   may be used to endorse or promote products derived from this software
   without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR
ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

### engine-sim

```text
Copyright 2022 AngeTheGreat (Ange Yaghi)

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```
