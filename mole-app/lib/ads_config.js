'use strict';
// 두더지 앱 광고(AdMob) 설정 — 안드로이드 앱 안에서만 씀 (웹에서는 가짜 광고 자리)
//  AdMob 앱 '두더지 게임' (ca-app-pub-8824642278407065~5292103438) 의 실제 광고 단위. 2026-11-29 만듦.
//  앱 ID 는 mole-android/android/app/src/main/res/values/strings.xml 의 admob_app_id 에.
//  시험할 때는 test 를 true 로 (자기 광고를 실제로 누르면 계정이 정지될 수 있음 — 에뮬레이터는 자동으로 테스트 광고가 나옴).
window.ADS_CONFIG = {
  test: false,
  banner: 'ca-app-pub-8824642278407065/6821128320',   // 맨 위 배너 (적응형 배너) — '맨위 배너'
  rewarded: 'ca-app-pub-8824642278407065/7402040261', // 광고 보고 이어하기 (보상형) — '이어하기'
};
