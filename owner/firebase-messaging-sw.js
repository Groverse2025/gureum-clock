// 사장님 휴대폰 알림 받기 (Firebase Cloud Messaging, 무료). 아래 설정은 index.html 의 FIREBASE_CONFIG 와 똑같이 넣기.
// 이 값들은 비밀이 아님(공개 웹 설정). 서버 키(서비스 계정)는 여기 넣지 않음.
const FIREBASE_CONFIG = { apiKey: 'AIzaSyABr5lArasu0iNhY8-efkbEyChopnWMRSc', authDomain: 'groverse-attendance.firebaseapp.com', projectId: 'groverse-attendance', messagingSenderId: '69108684868', appId: '1:69108684868:web:e71863482578b73d848411' };
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
if (FIREBASE_CONFIG.apiKey !== 'PASTE') {
  firebase.initializeApp(FIREBASE_CONFIG);
  firebase.messaging();   // 앱이 닫혀 있을 때 오는 알림은 Firebase 가 표시, 누르면 서버가 정한 주소(승인 화면)가 열림
}
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
