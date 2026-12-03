const quizMetadata = [

  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-01.webp",
    audio: "",
    options: [
      { text: "남자가 전선을 연결하고 있습니다." },
      { text: "남자가 전구를 교체하고 있습니다." },
      { text: "남자가 전기 계량기를 확인하고 있습니다." },
      { text: "남자가 콘센트를 청소하고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-02.webp",
    audio: "",
    options: [
      { text: "여자가 생선을 손질하고 있습니다." },
      { text: "여자가 고기를 냉장고에 넣고 있습니다." },
      { text: "여자가 채소를 씻고 있습니다." },
      { text: "여자가 냄비에 국을 끓이고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-03.webp",
    audio: "",
    options: [
      { text: "작업자가 바닥에 표시선을 그리고 있습니다." },
      { text: "작업자가 벽에 안내판을 붙이고 있습니다." },
      { text: "작업자가 안전모를 쓰고 있습니다." },
      { text: "작업자가 작업복을 세탁하고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-04.webp",
    audio: "",
    options: [
      { text: "여자가 우편물을 분류하고 있습니다." },
      { text: "여자가 봉투에 우표를 붙이고 있습니다." },
      { text: "여자가 편지를 읽고 있습니다." },
      { text: "여자가 택배 상자를 테이프로 붙이고 있습니다." }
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
      { text: "날씨가 추우니까 창문을 <u>닫아 주세요</u>." },
      { text: "날씨가 추우니까 창문을 <u>닫으면서 주세요</u>." },
      { text: "날씨가 추우니까 창문을 <u>닫고 싶어서 주세요</u>." },
      { text: "날씨가 추우니까 창문을 <u>닫은 후에 주세요</u>." }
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
      { text: "비가 많이 와서 길이 <u>막히지만</u> 있습니다." },
      { text: "비가 많이 와서 길이 <u>막히고</u> 있습니다." },
      { text: "비가 많이 와서 길이 <u>막히려고</u> 있습니다." },
      { text: "비가 많이 와서 길이 <u>막히니까</u> 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "7.",
    detail: "[보건소 건강검진 안내]\n지역 주민을 대상으로 무료 건강검진을 실시합니다.\n검진은 평일 오전 9시부터 오후 4시까지 받을 수 있습니다.\n검진을 받으려면 신분증을 가지고 오십시오.\n검진 전날 밤 10시부터 음식을 먹지 마십시오.",
    image: "set35-q7.png",
    audio: "",
    options: [
      { text: "건강검진은 주말에만 받을 수 있습니다." },
      { text: "검진을 받을 때 신분증이 필요합니다." },
      { text: "검진 전날 밤에 음식을 많이 먹어야 합니다." },
      { text: "건강검진을 받으려면 반드시 비용을 내야 합니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "8.",
    detail: "[기차역 물품 보관함 이용 안내]\n보관함은 역 대합실 안에 있습니다.\n물건을 넣은 후 화면에서 보관 시간을 선택하십시오.\n요금은 물건을 찾을 때 결제하면 됩니다.\n보관함 비밀번호를 잊어버리지 않도록 주의하십시오.",
    image: "set35-q8.png",
    audio: "",
    options: [
      { text: "보관함은 역 밖에 있습니다." },
      { text: "물건을 넣기 전에 요금을 내야 합니다." },
      { text: "보관함을 이용하려면 비밀번호를 기억해야 합니다." },
      { text: "보관 시간은 선택할 수 없습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "9.",
    detail: "[주차장 이용 안내]\n이 건물의 주차장은 방문객도 이용할 수 있습니다.\n입차 후 30분까지는 무료입니다.\n30분이 지나면 10분마다 주차 요금이 추가됩니다.\n나가실 때 출구의 무인 정산기에서 요금을 내십시오.",
    image: "set35-q9.png",
    audio: "",
    options: [
      { text: "방문객은 주차장을 이용할 수 없습니다." },
      { text: "주차 요금은 입차할 때 내야 합니다." },
      { text: "주차장은 한 시간 동안 무료입니다." },
      { text: "30분까지는 주차 요금이 없습니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "10.",
    detail: "[문화센터 요리 강좌 안내]\n다음 달부터 한국 음식 만들기 강좌를 시작합니다.\n수업은 매주 화요일 오후 2시에 진행됩니다.\n재료비는 수강료와 별도로 내야 합니다.\n신청은 이번 달 25일까지 안내 데스크에서 해 주십시오.",
    image: "set35-q10.png",
    audio: "",
    options: [
      { text: "수업은 매주 화요일에 있습니다." },
      { text: "재료비는 수강료에 포함되어 있습니다." },
      { text: "신청은 다음 달 25일까지 해야 합니다." },
      { text: "수업은 오전 9시에 시작합니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11.",
    detail: "물건을 잃어버렸으면 가까운 안내소에 ______ 신고하십시오.",
    image: "",
    audio: "",
    options: [
      { text: "먼저" },
      { text: "가끔" },
      { text: "나중에" },
      { text: "계속" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12.",
    detail: "기차표를 취소하면 날짜에 따라 수수료가 ______.",
    image: "",
    audio: "",
    options: [
      { text: "생깁니다" },
      { text: "열립니다" },
      { text: "넓어집니다" },
      { text: "끝납니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13.",
    detail: "이 제품은 사용하기 편하고 가격도 ______.",
    image: "",
    audio: "",
    options: [
      { text: "무겁습니다" },
      { text: "저렴합니다" },
      { text: "위험합니다" },
      { text: "복잡합니다" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14.",
    detail: "음식이 상하지 않도록 냉장고에 ______ 보관하세요.",
    image: "",
    audio: "",
    options: [
      { text: "차갑게" },
      { text: "시끄럽게" },
      { text: "가볍게" },
      { text: "느리게" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15.",
    detail: "버스를 타기 전에 목적지를 다시 ______.",
    image: "",
    audio: "",
    options: [
      { text: "확인하세요" },
      { text: "교환하세요" },
      { text: "보관하세요" },
      { text: "수리하세요" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16.",
    detail: "몸이 아프면 무리하지 말고 충분히 ______.",
    image: "",
    audio: "",
    options: [
      { text: "운전해야" },
      { text: "쉬어야" },
      { text: "움직여야" },
      { text: "청소해야" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "17. 다음 단어와 관계있는 것은 무엇입니까?",
    detail: "기차, 승강장, 승차권, 출발",
    image: "",
    audio: "",
    options: [
      { text: "여행" },
      { text: "세탁" },
      { text: "요리" },
      { text: "농사" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "18. 다음 단어와 비슷한 말은 무엇입니까?",
    detail: "부족하다",
    image: "",
    audio: "",
    options: [
      { text: "충분하다" },
      { text: "모자라다" },
      { text: "비슷하다" },
      { text: "복잡하다" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[19~20] 다음 글을 읽고 물음에 답하십시오.",
    num: "19.",
    detail: "수진 씨는 매주 토요일에 동네 시장에 갑니다. 시장에서는 가까운 농장에서 가져온 신선한 채소와 과일을 살 수 있습니다. 대형 마트보다 가격이 싼 물건도 많고, 상인들과 이야기를 나누는 재미도 있습니다. 그래서 수진 씨는 필요한 물건을 주로 동네 시장에서 구입합니다.",
    image: "",
    audio: "",
    options: [
      { text: "수진 씨는 시장에 매일 갑니다." },
      { text: "수진 씨는 시장에서 물건을 직접 만듭니다." },
      { text: "수진 씨는 동네 시장에서 물건을 사는 것을 좋아합니다." },
      { text: "수진 씨는 대형 마트에서만 물건을 삽니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[19~20] 다음 글을 읽고 물음에 답하십시오.",
    num: "20.",
    detail: "한국에서는 봄과 가을에 산을 찾는 사람들이 많습니다. 산에 갈 때는 편한 신발과 충분한 물을 준비하는 것이 좋습니다. 날씨가 갑자기 바뀔 수 있으므로 겉옷도 챙겨야 합니다. 그리고 산에 있는 식물이나 꽃을 함부로 꺾지 말아야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "산에 갈 때는 물을 준비하는 것이 좋습니다." },
      { text: "산에서는 꽃을 마음대로 꺾어도 됩니다." },
      { text: "겨울에만 산을 찾는 사람들이 많습니다." },
      { text: "산에 갈 때는 두꺼운 이불을 준비해야 합니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[21~22] 들은 것을 고르십시오.",
    num: "21.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-21.mp3",
    options: [
      { text: "승강장" },
      { text: "승강기" },
      { text: "승차권" },
      { text: "승객" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[21~22] 들은 것을 고르십시오.",
    num: "22.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-22.mp3",
    options: [
      { text: "검진을 받기 전에 신분증을 준비해 주세요." },
      { text: "검진을 받은 후에 신분증을 반납해 주세요." },
      { text: "검진을 받으려면 신청서를 작성해 주세요." },
      { text: "검진이 끝나면 안내 데스크로 와 주세요." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-25-1.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt24-34-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b6-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-24-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-25-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-03.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-26-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-36-1.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-01.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-10.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-28-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-29.mp3",
    options: [
      { text: "네, 신분증을 보여 드리겠습니다." },
      { text: "아니요, 아직 점심을 먹지 않았습니다." },
      { text: "네, 내일 다시 출발하겠습니다." },
      { text: "저는 버스로 출근합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-30.mp3",
    options: [
      { text: "오른쪽에 있는 출구입니다." },
      { text: "30분까지는 무료입니다." },
      { text: "아니요, 아직 신청하지 않았습니다." },
      { text: "다음 주 화요일입니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-31.mp3",
    options: [
      { text: "네, 제가 직접 만들었습니다." },
      { text: "오후 네 시에 문을 닫습니다." },
      { text: "화요일마다 수업이 있습니다." },
      { text: "안내 데스크에서 번호표를 받으세요." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-32.mp3",
    options: [
      { text: "아니요, 아직 도착하지 않았습니다." },
      { text: "네, 창문을 열어 놓았습니다." },
      { text: "출구에 있는 정산기에서 내면 됩니다." },
      { text: "저는 어제 시장에 갔습니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어지는 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-33.mp3",
    options: [
      { text: "네, 제가 먼저 확인해 보겠습니다." },
      { text: "아니요, 기차는 아직 출발하지 않았습니다." },
      { text: "오늘은 날씨가 아주 따뜻합니다." },
      { text: "저는 어제 친구를 만났습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-28-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-24-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-26-3.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/09/gpt14-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/09/gpt12-26-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-23-3.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화 를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b13-23-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-36-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "37. 여자는 무엇을 하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-37.mp3",
    options: [
      { text: "기차표를 취소하려고 합니다." },
      { text: "기차역에서 친구를 기다리려고 합니다." },
      { text: "기차표를 예매하려고 합니다." },
      { text: "기차역에서 물건을 찾으려고 합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "38. 남자는 왜 병원에 가려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-38.mp3",
    options: [
      { text: "건강검진을 받으려고 합니다." },
      { text: "친구를 만나려고 합니다." },
      { text: "약을 사려고 합니다." },
      { text: "운동을 배우려고 합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "39. 두 사람은 어디에서 만나기로 했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-39.mp3",
    options: [
      { text: "기차역 매표소 앞" },
      { text: "건물 입구 앞" },
      { text: "은행 정문 앞" },
      { text: "시장 입구 앞" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "40. 남자는 무엇을 확인하고 있습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-40.mp3",
    options: [
      { text: "건강검진 날짜" },
      { text: "기차 출발 시간" },
      { text: "주차 요금" },
      { text: "요리 수업 시간" }
    ],
    correct: 2,
    points: 2.5
  }
];