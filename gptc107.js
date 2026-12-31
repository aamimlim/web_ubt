const quizMetadata = [

  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-01.webp",
    audio: "",
    options: [
      { text: "남자가 종을 천으로 닦고 있습니다." },
      { text: "남자가 종을 망치로 두드리고 있습니다." },
      { text: "남자가 종을 상자에 넣고 있습니다." },
      { text: "남자가 종의 크기를 재고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-02.webp",
    audio: "",
    options: [
      { text: "여자가 유리 조각을 녹이고 있습니다." },
      { text: "여자가 색깔별로 유리 조각을 나누고 있습니다." },
      { text: "여자가 유리병에 물을 담고 있습니다." },
      { text: "여자가 유리창을 닦고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-03.webp",
    audio: "",
    options: [
      { text: "남자가 천막을 접고 있습니다." },
      { text: "남자가 천막에 구멍을 내고 있습니다." },
      { text: "남자가 텐트을 세우고 있습니다." },
      { text: "남자가 천막을 빨고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-04.webp",
    audio: "",
    options: [
      { text: "여자가 천에 무늬를 그리고 있습니다." },
      { text: "여자가 천을 다리미로 다리고 있습니다." },
      { text: "여자가 천의 길이를 재고 있습니다." },
      { text: "여자가 천에 단추를 달고 있습니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[5~6] 다음 중 밑줄 친 부분이 맞는 것은 무엇입니까?",
    num: "5.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "비가 오<u>더라도</u> 행사는 예정대로 진행합니다." },
      { text: "비가 오<u>더라도</u> 우산을 가져왔어요." },
      { text: "비가 오<u>더라도</u> 길이 미끄러워서 조심했습니다." },
      { text: "비가 오<u>더라도</u> 어제 집에 있었습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[5~6] 다음 중 밑줄 친 부분이 맞는 것은 무엇입니까?",
    num: "6.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "그 사람은 한국에 살<u>면서</u> 한국어를 배우기로 했습니다." },
      { text: "저는 음악을 듣<u>으면서</u> 숙제를 했습니다." },
      { text: "동생은 밥을 먹<u>으면서</u> 텔레비전을 봅니다." },
      { text: "친구는 버스를 기다리<u>면서</u> 전화를 했습니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-07.webp",
    audio: "",
    options: [
      { text: "매주 일요일에도 이용할 수 있습니다." },
      { text: "이용하려면 별도의 요금을 내야 합니다." },
      { text: "음식물 쓰레기의 물기를 제거한 후 넣어야 합니다." },
      { text: "비닐이 붙어 있는 음식물 쓰레기도 넣을 수 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "8. 다음 중 '재봉틀'과 관계있는 것은 무엇입니까?",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "바늘과 실" },
      { text: "망치와 못" },
      { text: "붓과 물감" },
      { text: "삽과 모종" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "9. '증발'에 대한 설명으로 맞는 것은 무엇입니까?",
    detail: "액체가 열을 받거나 주변 환경의 영향을 받아 기체로 변하는 현상입니다. 물이 마르거나 젖은 옷이 마를 때 이 현상이 일어납니다.",
    image: "",
    audio: "",
    options: [
      { text: "기체가 액체로 변하는 현상" },
      { text: "액체가 기체로 변하는 현상" },
      { text: "고체가 액체로 변하는 현상" },
      { text: "물질이 다른 물질로 바뀌는 현상" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "10. 다음 그래프의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-10.webp",
    audio: "",
    options: [
      { text: "사진 촬영을 좋아하는 사람이 가장 많습니다." },
      { text: "요리를 좋아하는 사람은 독서를 좋아하는 사람보다 적습니다." },
      { text: "공예를 좋아하는 사람은 산책을 좋아하는 사람보다 많습니다." },
      { text: "산책을 좋아하는 사람이 가장 많습니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[Q11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11. ",
    detail: "제품을 구입한 후에는 반드시 ______을 보관해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "영수증" },
      { text: "초대장" },
      { text: "시간표" },
      { text: "안내판" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[Q11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12. ",
    detail: "바닥에 기름이 떨어져 있으니 미끄러지지 않도록 조심해서 ______.",
    image: "",
    audio: "",
    options: [
      { text: "앉으십시오" },
      { text: "걸으십시오" },
      { text: "던지십시오" },
      { text: "기다리십시오" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[Q11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13. ",
    detail: "이 기계는 사용하기 전에 작동 상태를 ______해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "구경" },
      { text: "포장" },
      { text: "점검" },
      { text: "배달" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[Q11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14. ",
    detail: "이 식물은 햇빛이 너무 강하면 잘 자라지 않으므로 그늘에서 ______.",
    image: "",
    audio: "",
    options: [
      { text: "보관합니다" },
      { text: "운반합니다" },
      { text: "판매합니다" },
      { text: "키웁니다" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[Q11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15. .",
    detail: "회의가 시작되기 전에 자료를 참석자들에게 ______ 주십시오",
    image: "",
    audio: "",
    options: [
      { text: "나누어" },
      { text: "숨겨" },
      { text: "버려" },
      { text: "고쳐" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[Q11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16. ",
    detail: "이 도로는 공사 중이므로 다른 길로 ______ 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "연락해야" },
      { text: "우회해야" },
      { text: "신청해야" },
      { text: "계산해야" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[17-18] 다음 질문에 답하십시오.",
    num: "17. '물건을 일정한 장소에 두고 잘 관리하는 것'을 무엇이라고 합니까?",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "운송" },
      { text: "수리" },
      { text: "보관" },
      { text: "교환" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[17-18] 다음 질문에 답하십시오.",
    num: "18. 이 글의 중심 생각은 무엇입니까?",
    detail: "우리 동네에는 주민들이 함께 이용하는 작은 텃밭이 있습니다. 주민들은 정해진 구역에서 채소를 기르고, 수확한 채소를 이웃과 나누기도 합니다. 텃밭을 함께 관리하면서 서로 이야기를 나눌 수 있어 이웃 간의 관계도 좋아지고 있습니다.",
    image: "",
    audio: "",
    options: [
      { text: "주민들이 함께 텃밭을 가꾸는 좋은 점" },
      { text: "채소를 오래 보관하는 방법" },
      { text: "농기구를 안전하게 사용하는 방법" },
      { text: "텃밭을 만들 때 필요한 비용" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "다음 안내문을 읽고 물음에 답하십시오.",
    num: "19. 이 행사의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-19.webp",
    audio: "",
    options: [
      { text: "참가비를 내지 않아도 됩니다." },
      { text: "현장에서 직접 신청해야 합니다." },
      { text: "완성된 작품은 행사 당일 바로 받을 수 있습니다." },
      { text: "완성된 작품은 나중에 받을 수 있습니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "다음 안내문을 읽고 물음에 답하십시오.",
    num: "20. 이 안내의 내용으로 알 수 있는 것은 무엇입니까?",
    detail: "공동 사무 공간 이용 안내\n\n공동 사무 공간은 주민과 소규모 사업자가 함께 사용하는 업무 공간입니다. 이용자는 인터넷과 회의용 책상을 사용할 수 있습니다. 공간을 이용하려면 홈페이지에서 날짜와 시간을 선택해 예약해야 합니다. 예약한 시간보다 일찍 도착하더라도 앞 이용자가 사용 중이면 입장할 수 없습니다. 사용이 끝나면 개인 물품을 모두 가져가고 책상을 정리해 주십시오.",
    image: "",
    audio: "",
    options: [
      { text: "예약하지 않아도 언제든지 이용할 수 있습니다." },
      { text: "앞 이용자가 사용 중이면 기다려야 합니다." },
      { text: "회의용 책상은 사용할 수 없습니다." },
      { text: "개인 물품을 공간에 두고 가도 됩니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "21. 다음 단어를 듣고 알맞은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-21.mp3",
    options: [
      { text: "풍년" },
      { text: "풍경" },
      { text: "풍속" },
      { text: "풍선" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "22. 다음 문장을 듣고 알맞은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-22.mp3",
    options: [
      { text: "작업을 시작하기 전에 장갑을 벗으십시오." },
      { text: "작업이 끝난 후에 장갑을 세척하십시오." },
      { text: "장갑을 세척한 후에는 완전히 말려 주십시오." },
      { text: "젖은 장갑을 그대로 보관하십시오." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-25-4.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-24-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-25-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-02.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-26-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-36-3.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-25-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-03.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-36-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-28-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-29.mp3",
    options: [
      { text: "네, 안내 데스크에 문의해 보겠습니다." },
      { text: "아니요, 아직 문을 닫지 않았습니다." },
      { text: "네, 다음 주에 새로 만들겠습니다." },
      { text: "아니요, 책상 아래에 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-30.mp3",
    options: [
      { text: "네, 오전에는 사람이 많습니다." },
      { text: "네, 이쪽에 놓으면 됩니다." },
      { text: "아니요, 아직 날씨가 춥습니다." },
      { text: "네, 그분은 회사에 다닙니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-31.mp3",
    options: [
      { text: "네, 창문을 열어 놓았습니다." },
      { text: "아니요, 아직 점심을 먹지 않았습니다." },
      { text: "네, 여기에서 표를 사면 됩니다." },
      { text: "아니요, 그 길은 공사 중입니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-32.mp3",
    options: [
      { text: "네, 책을 빌린 지 한 달 됐습니다." },
      { text: "아니요, 아직 식사를 준비하지 않았습니다." },
      { text: "네, 그 가게는 시장 안에 있습니다." },
      { text: "네, 내일까지 제출하면 됩니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어질 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-33.mp3",
    options: [
      { text: "그럼 먼저 담당자에게 확인해 보겠습니다." },
      { text: "아니요, 오늘은 문을 열지 않습니다." },
      { text: "네, 어제 이미 다 먹었습니다." },
      { text: "그것은 책상 위에 놓여 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-34-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-35-1.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-03.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-27-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-36-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "37. 남자는 무엇을 하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-37.mp3",
    options: [
      { text: "새로운 운동을 배우려고 합니다." },
      { text: "자전거를 수리하려고 합니다." },
      { text: "친구에게 책을 빌리려고 합니다." },
      { text: "식당을 예약하려고 합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "38. 여자는 왜 약속 장소에 늦었습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-38.mp3",
    options: [
      { text: "길을 잘못 찾아서" },
      { text: "갑자기 비가 많이 와서" },
      { text: "휴대전화를 잃어버려서" },
      { text: "버스에서 물건을 두고 내려서" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "39. 남자는 여자에게 무엇을 부탁했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-39.mp3",
    options: [
      { text: "회의실을 예약해 달라고 했습니다." },
      { text: "점심 식사를 준비해 달라고 했습니다." },
      { text: "사진 파일을 보내 달라고 했습니다." },
      { text: "택배를 대신 받아 달라고 했습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "40. 여자는 어디에서 일합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-40.mp3",
    options: [
      { text: "동물 병원" },
      { text: "꽃 가게" },
      { text: "우체국" },
      { text: "박물관 안내실" }
    ],
    correct: 3,
    points: 2.5
  }
];