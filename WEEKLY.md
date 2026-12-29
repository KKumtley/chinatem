# 차이나템 주간 가격 확인
1. DJI 한국: 크롬에서 https://store.dji.com/kr?set_region=KR 를 열고 /kr/product/<u> 를 fetch, ld+json의 name과 offers.price 비교.
2. DJI 중국: https://store.dji.com/cn?set_region=CN 를 연 뒤 /cn/product/<u> 를 같은 방법으로 비교. 끝나면 ?set_region=KR 로 되돌린다.
3. 샤오미 한국: https://www.mi.com/kr/product-list/phone/xiaomi/ 에서 product-list 페이지들을 fetch, "name"과 "price_min" 비교. 클립과 워치 S5 41mm는 제품 페이지의 원 표기를 본다.
4. 샤오미 중국: https://www.mi.com/shop/search?keyword=<q> 의 .goods-item 글자를 읽는다. 줄 그은 정가가 있으면 정가를 쓴다(할인, 보조금 제외).
5. 로모 P는 정가 6,799위안의 할인가 3,699위안이라 먼저 본다.
6. 바뀐 것만 core.js의 kr/cn과 on을 고친다. 새 모델, 단종, 구성 변경, 20% 넘는 변동은 형에게 물어본다.
7. 제품 페이지(cats.js)는 core.js 가격으로 표를 다시 만들므로 따로 고치지 않는다. 로모 P 할인이 끝나면 cats.js의 할인 문장을 지운다. BASE 환율은 손으로 고치지 않는다. 가격을 고친 뒤 node site.js 전에 반드시 node record.js 를 돌린다. 빠진 날의 환율과 바뀐 가격을 history.json에 쌓고 BASE도 바꾼다. 가격이 안 바뀐 주에도 돌려서 배포한다. 잘못 적은 가격을 바로잡을 때는 가격 변경이 아니므로 history.json의 그 값도 직접 고친다.
