const quizMetadata = [
 
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-01.webp",
    audio: "",
    options: [
      { text: "남자가 저울의 수평을 맞추고 있습니다." },
      { text: "남자가 저울에 물건을 올려놓고 있습니다." },
      { text: "남자가 저울을 상자에 포장하고 있습니다." },
      { text: "남자가 저울의 전원을 끄고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-02.webp",
    audio: "",
    options: [
      { text: "여자가 달걀을 크기별로 나누고 있습니다." },
      { text: "여자가 달걀을 삶고 있습니다." },
      { text: "여자가 달걀을 상자에 포장하고 있습니다." },
      { text: "여자가 달걀 껍데기를 벗기고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-03.webp",
    audio: "",
    options: [
      { text: "작업자가 씨앗을 화분에 심고 있습니다." },
      { text: "작업자가 모종을 밭에 옮겨 심고 있습니다." },
      { text: "작업자가 농작물에 비료를 뿌리고 있습니다." },
      { text: "작업자가 수확한 채소를 씻고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-04.webp",
    audio: "",
    options: [
      { text: "남자가 종이 상자를 접고 있습니다." },
      { text: "남자가 신문지를 묶고 있습니다." },
      { text: "남자가 종이를 가위로 자르고 있습니다." },
      { text: "남자가 종이를 복사하고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },


  {
    text: "[5~6] 다음 중 밑줄 친 부분이 맞는 것은 무엇입니까?",
    num: "5.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "기계를 사용하기 전에 전원을 <u>켜야</u> 합니다." },
      { text: "기계를 사용하기 전에 전원을 <u>켜면서</u> 합니다." },
      { text: "기계를 사용하기 전에 전원을 <u>켜지만</u> 합니다." },
      { text: "기계를 사용하기 전에 전원을 <u>켜려고</u> 합니다." }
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
      { text: "길이 복잡하니까 조금 일찍 <u>출발했어요</u>." },
      { text: "길이 복잡하니까 조금 일찍 <u>출발하면서요</u>." },
      { text: "길이 복잡하니까 조금 일찍 <u>출발한데요</u>." },
      { text: "길이 복잡하니까 조금 일찍 <u>출발하기 때문에요</u>." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "7.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-07.webp",
    audio: "",
    options: [
      { text: "건전지는 일반 쓰레기와 함께 버려도 됩니다." },
      { text: "폐건전지는 전용 수거함에 넣어야 합니다." },
      { text: "건전지는 반드시 물로 씻어서 버려야 합니다." },
      { text: "수거함이 가득 차면 건전지를 주변에 놓아야 합니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "8.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-08.webp",
    audio: "",
    options: [
      { text: "탕 안에서 수영을 해도 됩니다." },
      { text: "귀중품은 탕 안에 가지고 들어가야 합니다." },
      { text: "사용한 수건은 집으로 가져가야 합니다." },
      { text: "목욕탕에 들어가기 전에 몸을 씻어야 합니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "9.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-09.webp",
    audio: "",
    options: [
      { text: "목요일에는 등산로 전체가 새로 개방됩니다." },
      { text: "공사 중인 구간은 이용할 수 없습니다." },
      { text: "등산객은 작업 구역을 지나가야 합니다." },
      { text: "안내 표지판은 모두 제거됩니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "10.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-10.webp",
    audio: "",
    options: [
      { text: "수업은 매주 월요일과 화요일에 있습니다." },
      { text: "수업은 오전 7시에 시작합니다." },
      { text: "수강 신청은 다음 달 5일까지 할 수 있습니다." },
      { text: "필기도구는 교실에서 나누어 줍니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11.",
    detail: "이 기계는 작동 중에 손을 가까이 대면 ______.",
    image: "",
    audio: "",
    options: [
      { text: "위험합니다" },
      { text: "편리합니다" },
      { text: "조용합니다" },
      { text: "간단합니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12.",
    detail: "사용하지 않는 전등은 전기를 아끼기 위해 ______.",
    image: "",
    audio: "",
    options: [
      { text: "켜 놓으세요" },
      { text: "꺼 주세요" },
      { text: "밝혀 주세요" },
      { text: "바꿔 주세요" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13.",
    detail: "제품에 문제가 있으면 구입한 곳에 ______ 교환할 수 있습니다.",
    image: "",
    audio: "",
    options: [
      { text: "문의하면" },
      { text: "운전하면" },
      { text: "연습하면" },
      { text: "도착하면" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14.",
    detail: "이곳은 사람들이 많이 다니는 곳이므로 큰 소리로 이야기하지 말고 ______ 말해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "천천히" },
      { text: "조용히" },
      { text: "급하게" },
      { text: "무겁게" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15.",
    detail: "비행기에 탈 때는 여권과 탑승권을 ______.",
    image: "",
    audio: "",
    options: [
      { text: "버려야 합니다" },
      { text: "숨겨야 합니다" },
      { text: "준비해야 합니다" },
      { text: "빌려야 합니다" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16.",
    detail: "비가 많이 오면 도로가 ______ 운전할 때 주의해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "미끄러우므로" },
      { text: "따뜻하므로" },
      { text: "깨끗하므로" },
      { text: "넓으므로" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "17. 다음 단어와 관계있는 것은 무엇입니까?",
    detail: "현미경, 실험실, 시험관, 연구원",
    image: "",
    audio: "",
    options: [
      { text: "연구" },
      { text: "운동" },
      { text: "관광" },
      { text: "세탁" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "18. 다음 단어와 비슷한 말은 무엇입니까?",
    detail: "선택하다",
    image: "",
    audio: "",
    options: [
      { text: "취소하다" },
      { text: "고르다" },
      { text: "버리다" },
      { text: "빌리다" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[19~20] 다음 글을 읽고 물음에 답하십시오.",
    num: "19.",
    detail: "지영 씨는 최근에 작은 베란다에서 허브를 기르기 시작했습니다. 아침마다 화분의 흙이 말랐는지 확인하고 필요한 만큼 물을 줍니다. 허브가 자라면 요리할 때 조금씩 따서 사용합니다. 직접 기른 식물을 음식에 넣을 수 있어서 지영 씨는 매우 즐거워합니다.",
    image: "",
    audio: "",
    options: [
      { text: "지영 씨는 허브를 시장에서만 구입합니다." },
      { text: "지영 씨는 베란다에서 식물을 기르고 있습니다." },
      { text: "지영 씨는 매일 꽃을 선물로 받습니다." },
      { text: "지영 씨는 화분에 물을 주지 않습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[19~20] 다음 글을 읽고 물음에 답하십시오.",
    num: "20.",
    detail: "요즘 일부 회사에서는 직원들이 집에서 일할 수 있도록 재택근무를 실시하고 있습니다. 출퇴근 시간을 줄일 수 있고 가족과 함께 보낼 시간도 많아집니다. 하지만 집에서 일할 때는 업무 시간과 휴식 시간을 잘 구분해야 합니다. 정해진 시간에 일을 시작하고 끝내는 습관이 중요합니다.",
    image: "",
    audio: "",
    options: [
      { text: "재택근무를 하면 출퇴근 시간이 줄어들 수 있습니다." },
      { text: "재택근무를 하면 반드시 회사에 가야 합니다." },
      { text: "집에서는 업무를 시작하는 시간을 정할 필요가 없습니다." },
      { text: "재택근무를 하면 휴식 시간을 가질 수 없습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[21~22] 들은 것을 고르십시오.",
    num: "21.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-21.mp3",
    options: [
      { text: "실험실" },
      { text: "식당" },
      { text: "시장" },
      { text: "공장" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[21~22] 들은 것을 고르십시오.",
    num: "22.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-22.mp3",
    options: [
      { text: "사용한 수건은 안내 데스크에 가져다주세요." },
      { text: "사용한 수건은 출구 옆 수거함에 넣어 주세요." },
      { text: "사용한 수건은 개인 사물함에 보관해 주세요." },
      { text: "사용한 수건은 목욕탕 입구에 걸어 주세요." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-02.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-23-3.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-25-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-23-3.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-27-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b13-24-3.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-28-4.webp" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-29.mp3",
    options: [
      { text: "네, 일반 쓰레기와 따로 버리면 됩니다." },
      { text: "아니요, 아직 식사를 하지 않았습니다." },
      { text: "오전 열 시에 시작합니다." },
      { text: "저는 오늘 기차를 타고 왔습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-30.mp3",
    options: [
      { text: "네, 제가 직접 준비하겠습니다." },
      { text: "아니요, 아직 출발하지 않았습니다." },
      { text: "출구 옆 수거함에 넣으시면 됩니다." },
      { text: "다음 주 금요일에 만납시다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-31.mp3",
    options: [
      { text: "아니요, 오늘은 휴관입니다." },
      { text: "우회로를 이용하시면 됩니다." },
      { text: "저는 버스를 타고 왔습니다." },
      { text: "오후 일곱 시에 수업이 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-32.mp3",
    options: [
      { text: "네, 매주 월요일에 쉽니다." },
      { text: "아니요, 아직 신청하지 않았습니다." },
      { text: "필기도구를 직접 준비하셔야 합니다." },
      { text: "저는 한국어를 배우고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어지는 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-33.mp3",
    options: [
      { text: "네, 제가 수거함이 어디에 있는지 알려 드릴게요." },
      { text: "아니요, 오늘은 버스를 타지 않았습니다." },
      { text: "저는 지난주에 영화를 봤습니다." },
      { text: "네, 이 음식은 조금 맵습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b6-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b6-26-1.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-26-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-35-4.webp" },
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-34-2.webp" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "37. 여자는 무엇을 하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-37.mp3",
    options: [
      { text: "실험실에서 일하려고 합니다." },
      { text: "외국어 회화 수업을 신청하려고 합니다." },
      { text: "등산을 하려고 합니다." },
      { text: "건전지를 사려고 합니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "38. 남자는 왜 미술관에 가지 못합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-38.mp3",
    options: [
      { text: "입장권을 잃어버렸기 때문입니다." },
      { text: "미술관이 너무 멀기 때문입니다." },
      { text: "월요일에 미술관이 쉬기 때문입니다." },
      { text: "친구와 약속이 있기 때문입니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "39. 두 사람은 무엇을 하기로 했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-39.mp3",
    options: [
      { text: "주말에 함께 등산하기" },
      { text: "저녁에 함께 식사하기" },
      { text: "도서관에서 공부하기" },
      { text: "기차역에서 만나기" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "40. 여자는 무엇을 준비해야 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-40.mp3",
    options: [
      { text: "여권과 탑승권" },
      { text: "운동화와 물병" },
      { text: "필기도구" },
      { text: "배변 봉투" }
    ],
    correct: 2,
    points: 2.5
  }
];