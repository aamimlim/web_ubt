const quizMetadata = [
  
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-01.webp",
    audio: "",
    options: [
      { text: "남자가 나무에 사다리를 기대고 있습니다." },
      { text: "남자가 나무의 가지를 자르고 있습니다." },
      { text: "남자가 나무에 비료를 주고 있습니다." },
      { text: "남자가 나무의 열매를 따고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-02.webp",
    audio: "",
    options: [
      { text: "여자가 신발 끈을 묶고 있습니다." },
      { text: "여자가 신발을 닦고 있습니다." },
      { text: "여자가 신발을 상자에 넣고 있습니다." },
      { text: "여자가 신발 밑창을 붙이고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-03.webp",
    audio: "",
    options: [
      { text: "작업자가 유리창을 닦고 있습니다." },
      { text: "작업자가 창문에 커튼을 달고 있습니다." },
      { text: "작업자가 창문을 열고 있습니다." },
      { text: "작업자가 창틀을 페인트칠하고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-04.webp",
    audio: "",
    options: [
      { text: "여자가 쌀을 씻고 있습니다." },
      { text: "여자가 밥을 그릇에 담고 있습니다." },
      { text: "여자가 김치를 썰고 있습니다." },
      { text: "여자가 반찬을 냉장고에 넣고 있습니다." }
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
      { text: "버스를 타려면 교통카드를 <u>찍어야</u> 합니다." },
      { text: "버스를 타려면 교통카드를 <u>찍으면서 해야</u> 합니다." },
      { text: "버스를 타려면 교통카드를 <u>찍은 때문에</u> 합니다." },
      { text: "버스를 타려면 교통카드를 <u>찍으려고 해서</u> 합니다." }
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
      { text: "날씨가 좋아서 밖에서 <u>산책할까요</u>?" },
      { text: "날씨가 좋아서 밖에서 <u>산책하니까요</u>?" },
      { text: "날씨가 좋아서 밖에서 <u>산책하면서요</u>?" },
      { text: "날씨가 좋아서 밖에서 <u>산책한 다음에요</u>?" }
    ],
    correct: 0,
    points: 2.5
  },


  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "7.",
    detail: "[시립 미술관 관람 안내]\n미술관은 매주 화요일부터 일요일까지 운영합니다.\n관람 시간은 오전 10시부터 오후 5시까지입니다.\n매주 월요일은 휴관합니다.\n전시실 안에서는 사진을 찍을 수 없습니다.",
    image: "",
    audio: "",
    options: [
      { text: "미술관은 매주 월요일에 운영합니다." },
      { text: "전시실 안에서 사진을 찍어도 됩니다." },
      { text: "미술관은 오후 5시에 문을 닫습니다." },
      { text: "미술관은 오전 8시부터 관람할 수 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "8.",
    detail: "[반려동물 놀이터 이용 안내]\n반려견은 반드시 목줄을 착용해야 합니다.\n배변 봉투를 준비하고 배설물은 직접 치워 주십시오.\n놀이터 안에서는 음식을 주지 마십시오.\n다른 반려견과 다툼이 생기지 않도록 주의하십시오.",
    image: "",
    audio: "",
    options: [
      { text: "반려견에게 목줄을 착용시켜야 합니다." },
      { text: "배설물은 관리 직원이 치워 줍니다." },
      { text: "놀이터에서 음식을 자유롭게 먹을 수 있습니다." },
      { text: "반려견을 혼자 두고 가도 됩니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "9.",
    detail: "[시외버스 예매 안내]\n인터넷이나 모바일 앱으로 승차권을 예매할 수 있습니다.\n출발 10분 전까지 승차권을 구입해 주십시오.\n좌석이 없으면 예매할 수 없습니다.\n예매한 승차권은 출발 시간과 날짜를 확인한 후 이용하십시오.",
    image: "",
    audio: "",
    options: [
      { text: "버스가 출발한 후에도 승차권을 구입할 수 있습니다." },
      { text: "좌석이 없어도 예매할 수 있습니다." },
      { text: "승차권은 버스 안에서만 구입할 수 있습니다." },
      { text: "인터넷이나 모바일 앱으로 승차권을 예매할 수 있습니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "10.",
    detail: "[공동 우산 대여 안내]\n갑자기 비가 올 때 안내 데스크에서 우산을 빌릴 수 있습니다.\n우산을 빌릴 때 이름과 연락처를 적어 주십시오.\n사용한 우산은 다음 날까지 반납해 주십시오.\n우산이 파손되었으면 직원에게 알려 주십시오.",
    image: "",
    audio: "",
    options: [
      { text: "우산은 돈을 내고 구입해야 합니다." },
      { text: "우산을 빌릴 때 이름과 연락처를 적어야 합니다." },
      { text: "우산은 일주일 안에 반납하면 됩니다." },
      { text: "우산이 고장 나면 그냥 두면 됩니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11.",
    detail: "기차를 놓치지 않으려면 역에 일찍 ______.",
    image: "",
    audio: "",
    options: [
      { text: "도착해야 합니다" },
      { text: "출발해야 합니다" },
      { text: "도착시키면 됩니다" },
      { text: "출발시키면 됩니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12.",
    detail: "이 가방은 너무 무거워서 혼자 들기가 ______.",
    image: "",
    audio: "",
    options: [
      { text: "간단합니다" },
      { text: "편리합니다" },
      { text: "어렵습니다" },
      { text: "가볍습니다" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13.",
    detail: "박물관에 들어가기 전에 입장권을 ______.",
    image: "",
    audio: "",
    options: [
      { text: "검사해야" },
      { text: "구입해야" },
      { text: "수리해야" },
      { text: "배달해야" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14.",
    detail: "다른 사람에게 피해를 주지 않도록 공공장소에서 ______ 행동해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "조심하게" },
      { text: "조심한" },
      { text: "조심히" },
      { text: "조심할" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15.",
    detail: "휴대 전화의 배터리가 없어서 충전기를 ______.",
    image: "",
    audio: "",
    options: [
      { text: "빌렸습니다" },
      { text: "버렸습니다" },
      { text: "잃었습니다" },
      { text: "나누었습니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16.",
    detail: "박물관에 전시된 물건은 손으로 ______ 안 됩니다.",
    image: "",
    audio: "",
    options: [
      { text: "만져도" },
      { text: "만지면" },
      { text: "만지려고" },
      { text: "만지지" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "17. 다음 단어와 관계있는 것은 무엇입니까?",
    detail: "비행기, 여권, 탑승권, 공항",
    image: "",
    audio: "",
    options: [
      { text: "출국" },
      { text: "세탁" },
      { text: "요리" },
      { text: "운동" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "18. 다음 단어와 비슷한 말은 무엇입니까?",
    detail: "깨끗하다",
    image: "",
    audio: "",
    options: [
      { text: "더럽다" },
      { text: "청결하다" },
      { text: "복잡하다" },
      { text: "위험하다" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[19~20] 다음 글을 읽고 물음에 답하십시오.",
    num: "19.",
    detail: "현우 씨는 주말마다 가족과 함께 자전거를 탑니다. 집 근처에는 강을 따라 자전거 도로가 있어서 안전하게 달릴 수 있습니다. 자전거를 타기 전에는 바퀴와 브레이크를 확인하고 헬멧도 꼭 씁니다. 운동도 하고 가족과 시간을 보낼 수 있어서 현우 씨는 자전거 타기를 좋아합니다.",
    image: "",
    audio: "",
    options: [
      { text: "현우 씨는 혼자 산책하는 것을 좋아합니다." },
      { text: "현우 씨는 평일마다 자전거를 탑니다." },
      { text: "현우 씨는 자전거를 타기 전에 안전을 확인합니다." },
      { text: "현우 씨의 집 근처에는 자전거 도로가 없습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[19~20] 다음 글을 읽고 물음에 답하십시오.",
    num: "20.",
    detail: "요즘 많은 사람들이 온라인으로 공연이나 영화를 예약합니다. 미리 좌석을 선택할 수 있고 현장에서 줄을 서지 않아도 되기 때문입니다. 하지만 예약할 때 날짜와 시간을 잘못 선택하면 변경이나 취소가 어려울 수 있습니다. 따라서 결제하기 전에 예약 내용을 다시 확인하는 것이 좋습니다.",
    image: "",
    audio: "",
    options: [
      { text: "온라인 예약은 날짜를 확인할 필요가 없습니다." },
      { text: "온라인 예약을 하면 항상 무료로 이용할 수 있습니다." },
      { text: "온라인 예약은 좌석을 선택할 수 없습니다." },
      { text: "결제하기 전에 예약 내용을 확인하는 것이 좋습니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[21~22] 들은 것을 고르십시오.",
    num: "21.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-21.mp3",
    options: [
      { text: "입장권" },
      { text: "승차권" },
      { text: "초대권" },
      { text: "교환권" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[21~22] 들은 것을 고르십시오.",
    num: "22.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-22.mp3",
    options: [
      { text: "사용한 우산은 오늘 안에 반납해 주세요." },
      { text: "빌린 우산은 다음 날까지 반납해 주세요." },
      { text: "우산을 빌리려면 돈을 먼저 내 주세요." },
      { text: "우산이 파손되면 새것으로 바꿔 주세요." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-27-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b13-24-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-01.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-26-2.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-25-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-01.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt24-35-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-08.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-23-3.webp" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-29.mp3",
    options: [
      { text: "네, 이쪽에서 신발을 벗으시면 됩니다." },
      { text: "아니요, 아직 표를 사지 않았습니다." },
      { text: "오후 다섯 시에 문을 닫습니다." },
      { text: "저는 어제 가족과 함께 갔습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-30.mp3",
    options: [
      { text: "아니요, 오늘은 비가 오지 않습니다." },
      { text: "네, 출발하기 전에 확인하겠습니다." },
      { text: "매주 월요일은 쉽니다." },
      { text: "안내 데스크에서 빌릴 수 있습니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-31.mp3",
    options: [
      { text: "네, 오른쪽에 있는 출입구입니다." },
      { text: "오전 열 시부터 관람할 수 있습니다." },
      { text: "아니요, 아직 예약하지 않았습니다." },
      { text: "저는 버스를 타고 출근합니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-32.mp3",
    options: [
      { text: "네, 가족과 함께 자전거를 탔습니다." },
      { text: "오늘은 날씨가 조금 흐립니다." },
      { text: "결제하기 전에 다시 확인해 보세요." },
      { text: "아니요, 사진을 찍을 수 없습니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어지는 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-33.mp3",
    options: [
      { text: "네, 제가 먼저 좌석을 확인해 볼게요." },
      { text: "아니요, 오늘은 일찍 퇴근합니다." },
      { text: "저는 주말에 영화를 봤습니다." },
      { text: "네, 여기에서 신발을 수리합니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-35-4.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-35-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-36-1.webp" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "37. 남자는 무엇을 하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-37.mp3",
    options: [
      { text: "박물관을 관람하려고 합니다." },
      { text: "공항에 가려고 합니다." },
      { text: "미술관에서 사진을 찍으려고 합니다." },
      { text: "공연 표를 취소하려고 합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "38. 여자는 왜 우산을 빌리려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-38.mp3",
    options: [
      { text: "우산을 잃어버렸기 때문입니다." },
      { text: "갑자기 비가 오기 때문입니다." },
      { text: "우산이 고장 났기 때문입니다." },
      { text: "친구에게 우산을 주려고 하기 때문입니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "39. 두 사람은 무엇을 확인하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-39.mp3",
    options: [
      { text: "버스 요금" },
      { text: "기차 출발 시간" },
      { text: "공연 시작 시간" },
      { text: "박물관 휴관일" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "40. 남자는 주말에 무엇을 하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-40.mp3",
    options: [
      { text: "가족과 함께 자전거를 타려고 합니다." },
      { text: "친구와 낚시를 하려고 합니다." },
      { text: "집에서 요리를 하려고 합니다." },
      { text: "미술관에서 그림을 보려고 합니다." }
    ],
    correct: 0,
    points: 2.5
  }
];