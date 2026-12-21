const quizMetadata = [
   {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-01.webp",
    audio: "",
    options: [
      { text: "남자가 서류를 복사하고 있습니다." },
      { text: "남자가 서류를 분쇄하고 있습니다." },
      { text: "남자가 서류에 도장을 찍고 있습니다." },
      { text: "남자가 서류를 봉투에 넣고 있습니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-02.webp",
    audio: "",
    options: [
      { text: "여자가 전자레인지 안을 청소하고 있습니다." },
      { text: "여자가 음식을 접시에 담고 있습니다." },
      { text: "여자가 전자레인지의 시간을 맞추고 있습니다." },
      { text: "여자가 냉장고 문을 닫고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-03.webp",
    audio: "",
    options: [
      { text: "남자가 악보를 읽고 있습니다." },
      { text: "남자가 악기를 닦고 있습니다." },
      { text: "남자가 의자를 옮기고 있습니다." },
      { text: "남자가 음악을 녹음하고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-04.webp",
    audio: "",
    options: [
      { text: "여자가 신발 끈을 묶고 있습니다." },
      { text: "여자가 신발을 상자에 넣고 있습니다." },
      { text: "여자가 신발을 신고 있습니다." },
      { text: "여자가 신발 밑창을 털고 있습니다." }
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
      { text: "작업을 시작하기 전에 안전 장비를 <u>착용해야 합니다</u>." },
      { text: "작업을 시작하기 전에 안전 장비를 <u>착용하고 싶습니다</u>." },
      { text: "작업을 시작하기 전에 안전 장비를 <u>착용한 적이 있습니다</u>." },
      { text: "작업을 시작하기 전에 안전 장비를 <u>착용하는 중입니다</u>." }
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
      { text: "회의가 끝난 <u>동안</u> 사무실로 돌아갔습니다." },
      { text: "회의가 끝나자마자 <u>후에</u> 사무실로 돌아갔습니다." },
      { text: "회의가 끝난 <u>뒤에</u> 사무실로 돌아갔습니다." },
      { text: "회의가 끝나기 <u>때문에</u> 사무실로 돌아갔습니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-07.webp",
    audio: "",
    options: [
      { text: "암벽장은 매주 수요일에 문을 닫습니다." },
      { text: "만 14세 이상이면 이용할 수 있습니다." },
      { text: "이용료는 하루에 5,000원입니다." },
      { text: "안전 교육을 받지 않아도 이용할 수 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "8. 다음 중 '풍향계'와 관계있는 것은 무엇입니까?",
    detail: "풍향계",
    image: "",
    audio: "",
    options: [
      { text: "바람이 부는 방향" },
      { text: "땅속의 온도" },
      { text: "물의 깊이" },
      { text: "공기의 무게" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "9. '반납'은 무슨 뜻입니까?",
    detail: "빌리거나 사용한 물건을 원래 주인이나 정해진 장소에 돌려주는 것",
    image: "",
    audio: "",
    options: [
      { text: "물건을 새로 구입하는 것" },
      { text: "물건을 다른 사람에게 판매하는 것" },
      { text: "물건을 깨끗하게 닦는 것" },
      { text: "빌린 물건을 돌려주는 것" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "10. 이 그래프의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-10.webp",
    audio: "",
    options: [
      { text: "포장재를 줄이는 방법이 가장 많습니다." },
      { text: "장바구니 사용하기는 20%입니다." },
      { text: "음식물을 남기지 않는 방법이 가장 많습니다." },
      { text: "물건을 재사용하는 방법은 25%입니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11. ",
    detail: "기계에 이상이 생기면 바로 담당자에게 ________.",
    image: "",
    audio: "",
    options: [
      { text: "신고해야 합니다" },
      { text: "구경해야 합니다" },
      { text: "연습해야 합니다" },
      { text: "보관해야 합니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12.",
    detail: "이 제품은 물에 약하므로 젖지 않게 ________.",
    image: "",
    audio: "",
    options: [
      { text: "흔들어야 합니다" },
      { text: "보관해야 합니다" },
      { text: "잘라야 합니다" },
      { text: "빌려야 합니다" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13. ",
    detail: "이 서류에 빠진 내용이 있는지 다시 ________.",
    image: "",
    audio: "",
    options: [
      { text: "운반하세요" },
      { text: "교환하세요" },
      { text: "확인하세요" },
      { text: "포장하세요" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14. ",
    detail: "도서관에서는 다른 사람에게 방해가 되지 않도록 ________.",
    image: "",
    audio: "",
    options: [
      { text: "큰 소리로 이야기해야 합니다" },
      { text: "전화를 오래 해야 합니다" },
      { text: "음식을 먹어야 합니다" },
      { text: "조용히 해야 합니다" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15. ",
    detail: "신청서를 작성한 다음 사진을 한 장 ________.",
    image: "",
    audio: "",
    options: [
      { text: "붙이십시오" },
      { text: "끓이십시오" },
      { text: "접으십시오" },
      { text: "씻으십시오" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16. ",
    detail: "오늘 사용할 장비는 작업이 끝난 후 제자리에 ________.",
    image: "",
    audio: "",
    options: [
      { text: "숨겨야 합니다" },
      { text: "놓아야 합니다" },
      { text: "버려야 합니다" },
      { text: "팔아야 합니다" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[17-18] 다음 질문에 답하십시오.",
    num: "17. 다음 설명에 알맞은 단어를 고르십시오.",
    detail: "햇빛에 포함되어 있으며 피부에 영향을 줄 수 있는 빛입니다. 햇빛이 강할 때는 이것을 막기 위해 모자나 선크림을 사용합니다.",
    image: "",
    audio: "",
    options: [
      { text: "소음" },
      { text: "습기" },
      { text: "자외선" },
      { text: "먼지" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[17-18] 다음 질문에 답하십시오.",
    num: "18. 다음 글의 중심 생각으로 알맞은 것을 고르십시오.",
    detail: "요즘에는 필요한 물건을 이웃과 함께 사용하는 사람들이 늘고 있습니다. 자주 사용하지 않는 공구나 캠핑용품을 함께 빌려 쓰면 개인이 물건을 사는 비용을 줄일 수 있습니다. 또한 물건을 오래 사용할 수 있어 자원 낭비도 줄일 수 있습니다.",
    image: "",
    audio: "",
    options: [
      { text: "새로운 물건을 자주 사야 합니다." },
      { text: "이웃과 물건을 함께 사용하면 좋은 점이 있습니다." },
      { text: "캠핑용품은 반드시 개인이 가지고 있어야 합니다." },
      { text: "공구를 사용하는 방법은 배우기 어렵습니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[19~20] 다음을 읽고 물음에 답하십시오.",
    num: "19. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-19.webp",
    audio: "",
    options: [
      { text: "행사는 오후 5시에 끝납니다." },
      { text: "행사 당일에도 현장에서 신청할 수 있습니다." },
      { text: "지역 주민은 참가비를 내야 합니다." },
      { text: "판매할 물건은 깨끗하게 준비해야 합니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[19~20] 다음을 읽고 물음에 답하십시오.",
    num: "20. 이 글의 내용과 같은 것은 무엇입니까?",
    detail: "요즘 일부 회사에서는 직원들이 출근 시간을 자유롭게 정할 수 있는 제도를 운영하고 있습니다. 직원들은 정해진 근무 시간을 지키면서 개인의 생활에 맞게 출근 시간을 선택할 수 있습니다. 이 제도를 이용하면 출퇴근 시간의 혼잡을 피할 수 있고, 개인 일정도 더 편리하게 관리할 수 있습니다. 다만 회사에서 정한 회의 시간이나 공동 업무 시간에는 맞춰야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "직원들은 원하는 시간만큼 일하면 됩니다." },
      { text: "정해진 근무 시간은 지키지 않아도 됩니다." },
      { text: "직원들은 개인 생활에 맞게 출근 시간을 선택할 수 있습니다." },
      { text: "회사 회의 시간은 직원마다 다르게 정합니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "21. ",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-21.mp3",
    options: [
      { text: "수도꼭지" },
      { text: "소화기" },
      { text: "손잡이" },
      { text: "송풍기" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "22. ",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-22.mp3",
    options: [
      { text: "창문을 조금 열어 놓으세요." },
      { text: "창문을 깨끗하게 닦으세요." },
      { text: "창문을 새것으로 바꾸세요." },
      { text: "창문에 종이를 붙이세요." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-36-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-35-1.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-23-2.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-28-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-25-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-23-2.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-26.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-35-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-26-2.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-28-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-23-3.webp" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-29.mp3",
    options: [
      { text: "네, 오른쪽 서랍에 있습니다." },
      { text: "아니요, 어제 다녀왔습니다." },
      { text: "네, 지금 출발하겠습니다." },
      { text: "아니요, 아직 주문하지 않았습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-30.mp3",
    options: [
      { text: "네, 다음 주에 시작합니다." },
      { text: "아니요, 아직 결정하지 못했습니다." },
      { text: "네, 여기에서 기다리겠습니다." },
      { text: "아니요, 어제보다 덜 춥습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-31.mp3",
    options: [
      { text: "네, 우체국에서 보냈습니다." },
      { text: "아니요, 점심을 먹었습니다." },
      { text: "네, 세 장 복사해 주세요." },
      { text: "아니요, 문이 잠겨 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-32.mp3",
    options: [
      { text: "네, 내일은 쉬는 날입니다." },
      { text: "아니요, 아직 읽지 않았습니다." },
      { text: "네, 창고 안에 있습니다." },
      { text: "아니요, 전원을 끄지 않았습니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어질 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-33.mp3",
    options: [
      { text: "그럼 제가 문을 잡아 드릴게요." },
      { text: "아니요, 아직 도착하지 않았어요." },
      { text: "네, 지난주에 신청했어요." },
      { text: "그럼 내일 다시 전화할게요." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-36-1.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-35-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-35-4.webp" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "37. 남자는 무엇을 준비하고 있습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-37.mp3",
    options: [
      { text: "회의 자료" },
      { text: "출장 가방" },
      { text: "점심 식사" },
      { text: "작업복" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "38. 여자는 왜 약속 장소에 늦습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-38.mp3",
    options: [
      { text: "버스를 잘못 탔기 때문에" },
      { text: "길에서 친구를 만났기 때문에" },
      { text: "약속 시간을 잊어버렸기 때문에" },
      { text: "휴대전화를 잃어버렸기 때문에" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "39. 두 사람은 언제 다시 연락하기로 했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-39.mp3",
    options: [
      { text: "오늘 저녁" },
      { text: "내일 아침" },
      { text: "모레 오후" },
      { text: "다음 주 금요일" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "40. 남자는 오늘 무엇을 해야 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-40.mp3",
    options: [
      { text: "고객에게 전화를 해야 합니다." },
      { text: "새로운 장비를 주문해야 합니다." },
      { text: "창고를 청소해야 합니다." },
      { text: "야간 근무를 해야 합니다." }
    ],
    correct: 3,
    points: 2.5
  }
];