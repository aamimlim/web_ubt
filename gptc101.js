const quizMetadata = [

  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-01.webp",
    audio: "",
    options: [
      { text: "남자가 지도를 접고 있습니다." },
      { text: "남자가 지도를 펼쳐서 보고 있습니다." },
      { text: "남자가 사진을 정리하고 있습니다." },
      { text: "남자가 안내 책자를 나누어 주고 있습니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-02.webp",
    audio: "",
    options: [
      { text: "여자가 퍼즐을 맞추고 있습니다." },
      { text: "여자가 그림을 액자에 넣고 있습니다." },
      { text: "여자가 종이를 자르고 있습니다." },
      { text: "여자가 상자를 포장하고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-03.webp",
    audio: "",
    options: [
      { text: "남자가 유리창을 닦고 있습니다." },
      { text: "남자가 벽에 시계를 걸고 있습니다." },
      { text: "남자가 문에 경첩을 설치하고 있습니다." },
      { text: "남자가 전등을 교체하고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-04.webp",
    audio: "",
    options: [
      { text: "여자가 화분에 이름표를 꽂고 있습니다." },
      { text: "여자가 꽃다발을 만들고 있습니다." },
      { text: "여자가 과일을 씻고 있습니다." },
      { text: "여자가 채소를 다듬고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[5~6] 다음 중 밑줄 친 부분이 맞는 것은 무엇입니까?",
    num: "5.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "시간이 <u>남으면</u> 도서관에 갈 거예요." },
      { text: "시간이 <u>남아서</u> 도서관에 가고 싶어요?" },
      { text: "시간이 <u>남으니까</u> 어제 도서관에 갔어요." },
      { text: "시간이 <u>남지만</u> 내일 일찍 출근했어요." }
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
      { text: "짐을 <u>옮기려고</u> 손수레를 빌렸습니다." },
      { text: "짐을 <u>옮기니까</u> 손수레를 빌릴 거예요." },
      { text: "짐을 <u>옮기지만</u> 손수레를 빌렸습니까?" },
      { text: "짐을 <u>옮기면서</u> 손수레를 빌릴 예정이었습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-07.webp",
    audio: "",
    options: [
      { text: "강당은 매주 월요일에 문을 닫습니다." },
      { text: "강당 이용은 무료입니다." },
      { text: "강당은 밤 8시까지 이용할 수 있습니다." },
      { text: "신분증 없이 강당을 신청할 수 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "8. 도르래와 관련 있는 것은 무엇입니까?",
    detail: "도르래",
    image: "",
    audio: "",
    options: [
      { text: "무거운 물건을 들어 올릴 때 사용하는 장치" },
      { text: "나무 표면을 매끄럽게 만드는 도구" },
      { text: "금속을 자를 때 사용하는 기계" },
      { text: "액체의 온도를 측정하는 기구" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "9. '검수'에 대한 설명으로 알맞은 것은 무엇입니까?",
    detail: "검수",
    image: "",
    audio: "",
    options: [
      { text: "물건을 다른 장소로 옮기는 일" },
      { text: "제품이나 물품의 상태와 수량을 확인하는 일" },
      { text: "물건을 일정한 가격으로 판매하는 일" },
      { text: "고장 난 기계를 새것으로 바꾸는 일" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "10. 위 그래프의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-10.webp",
    audio: "",
    options: [
      { text: "주거비가 식비보다 높습니다." },
      { text: "통신비와 교통비의 비율은 같습니다." },
      { text: "식비가 전체 지출에서 가장 큰 비율을 차지합니다." },
      { text: "문화·여가비는 주거비보다 많습니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11. ",
    detail: "서류를 제출하기 전에 빠진 내용이 없는지 다시 ______.",
    image: "",
    audio: "",
    options: [
      { text: "확인하십시오" },
      { text: "구경하십시오" },
      { text: "출발하십시오" },
      { text: "보관하십시오" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12. ",
    detail: "이 기계는 작동 중에 덮개를 열면 위험하므로 절대로 ______.",
    image: "",
    audio: "",
    options: [
      { text: "열지 마십시오" },
      { text: "기다리지 마십시오" },
      { text: "기록하지 마십시오" },
      { text: "이동하지 마십시오" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13. ",
    detail: "이 상품은 색상이 마음에 들지 않아서 다른 색으로 ______.",
    image: "",
    audio: "",
    options: [
      { text: "교환하고 싶습니다" },
      { text: "수리하고 싶습니다" },
      { text: "폐기하고 싶습니다" },
      { text: "운반하고 싶습니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14.",
    detail: " 시험이 진행되는 동안에는 휴대 전화를 ______.",
    image: "",
    audio: "",
    options: [
      { text: "사용하면 안 됩니다" },
      { text: "빌리면 좋습니다" },
      { text: "충전하면 됩니다" },
      { text: "보관하면 됩니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15. ",
    detail: "새로 설치한 프로그램을 사용하려면 먼저 사용 방법을 ______.",
    image: "",
    audio: "",
    options: [
      { text: "익혀야 합니다" },
      { text: "버려야 합니다" },
      { text: "나누어야 합니다" },
      { text: "씻어야 합니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16. ",
    detail: "작업이 끝난 후에는 사용한 장비를 원래 ______.",
    image: "",
    audio: "",
    options: [
      { text: "자리에 놓으십시오" },
      { text: "가격에 판매하십시오" },
      { text: "시간에 맞추십시오" },
      { text: "방향으로 운전하십시오" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[17~18] 다음 글을 읽고 물음에 답하십시오.",
    num: "17. 빈칸에 들어갈 가장 알맞은 단어를 고르십시오.",
    detail: "공장에서는 제품을 만들 때 먼지나 작은 이물질이 들어가지 않도록 관리해야 합니다. 특히 전자 부품을 조립하는 곳에서는 작업 공간의 공기를 깨끗하게 유지하는 것이 중요합니다. 이런 환경을 만들기 위해 사용하는 장비를 ______ 장비라고 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "방진" },
      { text: "방수" },
      { text: "방음" },
      { text: "방풍" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[17~18] 다음 글을 읽고 물음에 답하십시오.",
    num: "18. 이 글의 중심 내용은 무엇입니까?",
    detail: "최근 일부 지역에서는 오래된 자전거를 수리해 다시 사용하는 활동이 늘고 있습니다. 주민들은 고장 난 자전거를 수리하는 방법을 배우고, 사용할 수 있는 부품은 다른 자전거에 활용합니다. 이러한 활동은 자원을 절약하고 쓰레기를 줄이는 데 도움이 됩니다.",
    image: "",
    audio: "",
    options: [
      { text: "자전거를 새로 구입하는 방법" },
      { text: "자전거 수리와 재사용의 장점" },
      { text: "자전거 도로를 만드는 과정" },
      { text: "자전거 대여 장소를 찾는 방법" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[19~20] 다음을 읽고 물음에 답하십시오.",
    num: "19. 이 행사에 대한 설명으로 맞는 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-19.webp",
    audio: "",
    options: [
      { text: "참가자는 공구를 모두 직접 준비해야 합니다." },
      { text: "참가비를 내야 신청할 수 있습니다." },
      { text: "구청 홈페이지에서 신청할 수 있습니다." },
      { text: "모집 인원은 30명입니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[19~20] 다음을 읽고 물음에 답하십시오.",
    num: "20. 이 글의 내용과 같은 것은 무엇입니까?",
    detail: "전기 자동차를 충전할 때는 충전기의 상태와 연결 부위를 먼저 확인해야 합니다. 충전이 끝나면 케이블을 안전하게 분리하고 정해진 장소에 정리해야 합니다. 비가 많이 오거나 충전 장치가 손상된 경우에는 사용하지 말고 관리자에게 알려야 합니다. 올바른 충전 습관은 사고를 예방하고 충전 시설을 오래 사용하는 데 도움이 됩니다.",
    image: "",
    audio: "",
    options: [
      { text: "충전이 끝난 케이블은 바닥에 놓아야 합니다." },
      { text: "충전 장치가 손상되어도 계속 사용해야 합니다." },
      { text: "충전 전에는 연결 부위의 상태를 확인해야 합니다." },
      { text: "비가 오면 충전 시설을 더 오래 사용할 수 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "21.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-21.mp3",
    options: [
      { text: "도르래" },
      { text: "저울" },
      { text: "망치" },
      { text: "사다리" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "22.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-22.mp3",
    options: [
      { text: "사용한 장갑은 세척한 후 지정된 곳에 말려 주십시오." },
      { text: "작업이 끝나면 창문을 모두 닫아 주십시오." },
      { text: "물품을 받은 후에는 바로 포장을 버려 주십시오." },
      { text: "기계가 멈추면 전원을 다시 켜 주십시오." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b5-27-3.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-08.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-24-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt24-35-2.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-35-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-26-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-25-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-26-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-25-4.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-01.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-28-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-02.webp" }
    ],
    correct: 1,
    points: 2.5
  },

 {
  text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
  num: "29.",
  detail: "",
  image: "",
  audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-29.mp3",
  options: [
    { text: "안내 데스크에 문의해 보세요." },
    { text: "오늘은 날씨가 맑습니다." },
    { text: "가방을 새로 구입했습니다." },
    { text: "오후에 출발할 예정입니다." }
  ],
  correct: 0,
  points: 2.5
},
{
  text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
  num: "30.",
  detail: "",
  image: "",
  audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-30.mp3",
  options: [
    { text: "네, 회의실은 3층에 있습니다." },
    { text: "아니요, 아직 결정하지 못했습니다." },
    { text: "네, 어제 모두 먹었습니다." },
    { text: "아니요, 새 옷을 샀습니다." }
  ],
  correct: 1,
  points: 2.5
},
{
  text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
  num: "31.",
  detail: "",
  image: "",
  audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-31.mp3",
  options: [
    { text: "네, 안내 방송을 들었습니다." },
    { text: "아니요, 아직 출발하지 않았습니다." },
    { text: "네, 이쪽으로 옮겨 놓겠습니다." },
    { text: "아니요, 점심을 먹지 않았습니다." }
  ],
  correct: 2,
  points: 2.5
},
{
  text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
  num: "32.",
  detail: "",
  image: "",
  audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-32.mp3",
  options: [
    { text: "네, 다음 주에 다시 방문하겠습니다." },
    { text: "아니요, 아직 신청서를 작성하지 않았습니다." },
    { text: "네, 창문을 닫아 놓았습니다." },
    { text: "아니요, 그 물건은 제 것이 아닙니다." }
  ],
  correct: 1,
  points: 2.5
},

  {
    text: "다음 대화를 듣고 이어질 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-33.mp3",
    options: [
      { text: "네, 잠시 보관해 드리겠습니다." },
      { text: "아니요, 오늘은 문을 닫습니다." },
      { text: "네, 내일 비가 온다고 합니다." },
      { text: "아니요, 아직 식사하지 않았습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-34-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b5-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-27-1.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-35-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-34-1.webp" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[37~40] 다음을 듣고 질문에 알맞은 답을 고르십시오.",
    num: "37. 여자는 무엇을 확인하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-37.mp3",
    options: [
      { text: "택배를 보낸 날짜" },
      { text: "수리 비용" },
      { text: "주문한 물품의 수량" },
      { text: "회의 시작 시간" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 질문에 알맞은 답을 고르십시오.",
    num: "38. 남자가 약속 장소에 늦은 이유는 무엇입니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-38.mp3",
    options: [
      { text: "버스 노선을 잘못 확인해서" },
      { text: "휴대 전화를 집에 두고 와서" },
      { text: "갑자기 손님이 찾아와서" },
      { text: "은행 업무가 오래 걸려서" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 질문에 알맞은 답을 고르십시오.",
    num: "39. 두 사람은 언제 만나기로 했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-39.mp3",
    options: [
      { text: "오늘 저녁" },
      { text: "내일 오전" },
      { text: "금요일 오후" },
      { text: "다음 주 화요일" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 질문에 알맞은 답을 고르십시오.",
    num: "40. 여자는 왜 교육에 참석할 수 없습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-40.mp3",
    options: [
      { text: "가족과 함께 병원에 가야 해서" },
      { text: "다른 지역으로 출장을 가야 해서" },
      { text: "개인 약속이 있어서" },
      { text: "근무 시간이 변경되어서" }
    ],
    correct: 1,
    points: 2.5
  }
];