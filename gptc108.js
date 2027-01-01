
const quizMetadata = [

  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-01.webp",
    audio: "",
    options: [
      { text: "여자가 대나무로 바구니를 짜고 있습니다." },
      { text: "여자가 대나무를 톱으로 자르고 있습니다." },
      { text: "여자가 바구니에 과일을 담고 있습니다." },
      { text: "여자가 바구니의 손잡이를 고치고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-02.webp",
    audio: "",
    options: [
      { text: "남자가 나무에 물을 주고 있습니다." },
      { text: "남자가 분재의 잔가지를 가위로 다듬고 있습니다." },
      { text: "남자가 나무를 화분에서 꺼내고 있습니다." },
      { text: "남자가 나뭇잎을 빗자루로 쓸고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-03.webp",
    audio: "",
    options: [
      { text: "여자가 가죽을 물에 담그고 있습니다." },
      { text: "여자가 가죽 가방을 꿰매고 있습니다." },
      { text: "여자가 도구로 가죽에 무늬를 새기고 있습니다." },
      { text: "여자가 가죽을 옷걸이에 걸고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-04.webp",
    audio: "",
    options: [
      { text: "남자가 어항에 물고기를 넣고 있습니다." },
      { text: "남자가 어항의 유리를 닦고 있습니다." },
      { text: "남자가 물고기에게 먹이를 주고 있습니다." },
      { text: "남자가 어항의 여과 장치를 청소하고 있습니다." }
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
      { text: "이 일은 힘들기는 하지만 배울 점이 많습니다." },
      { text: "날씨가 춥기는 하지만 두꺼운 옷을 입었어요 어제." },
      { text: "그 식당은 맛있기는 하지만 음식이 먹었습니다." },
      { text: "한국어를 공부하기는 하지만 시험을 합격했으면." }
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
      { text: "내일은 비가 오니까 우산을 가져가<u>야겠어요</u>." },
      { text: "저는 어제 일찍 집에 가<u>야겠어요</u>." },
      { text: "동생은 지금 밥을 먹<u>어야겠어요</u> 어제." },
      { text: "지난주에는 병원에 가<u>야겠어요</u>." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-07.webp",
    audio: "",
    options: [
      { text: "매주 화요일에 이용할 수 없습니다." },
      { text: "이용 요금은 시간당 2,000원입니다." },
      { text: "식재료를 무료로 제공해 줍니다." },
      { text: "이용 당일에 홈페이지에서 예약해야 합니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "8. 다음 중 '온실'과 관계있는 것은 무엇입니까?",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "식물과 온도 조절" },
      { text: "물고기와 수족관" },
      { text: "자동차와 연료" },
      { text: "책과 서가" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "9. '응결'에 대한 설명으로 맞는 것은 무엇입니까?",
    detail: "공기 중에 있는 수증기가 차가운 표면을 만나 물방울로 변하는 현상입니다. 추운 날 창문 안쪽에 물방울이 맺히는 것이 한 가지 예입니다.",
    image: "",
    audio: "",
    options: [
      { text: "액체가 기체로 변하는 현상" },
      { text: "고체가 액체로 변하는 현상" },
      { text: "기체가 액체로 변하는 현상" },
      { text: "액체가 고체로 변하는 현상" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "10. 다음 그래프의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-10.webp",
    audio: "",
    options: [
      { text: "전통 시장을 이용하는 사람이 가장 많습니다." },
      { text: "온라인 쇼핑몰을 이용하는 사람은 농가 직거래보다 많습니다." },
      { text: "동네 가게를 이용하는 사람은 10%입니다." },
      { text: "대형 마트를 이용하는 사람이 가장 적습니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11. ",
    detail: "이 기계는 온도가 너무 높아지면 자동으로 작동을 ______.",
    image: "",
    audio: "",
    options: [
      { text: "멈춥니다" },
      { text: "늘어납니다" },
      { text: "나눕니다" },
      { text: "빌립니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12. ",
    detail: "도서관에서는 다른 사람에게 방해가 되지 않도록 ______ 말해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "급하게" },
      { text: "조용하게" },
      { text: "정확하게" },
      { text: "자유롭게" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13. ",
    detail: "이 제품은 사용 설명서에 따라 조립해야 안전하게 ______ 수 있습니다.",
    image: "",
    audio: "",
    options: [
      { text: "버릴" },
      { text: "나눌" },
      { text: "사용할" },
      { text: "구경할" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14. ",
    detail: "기온이 영하로 내려가면 수도관이 얼 수 있으므로 미리 ______해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "판매" },
      { text: "연습" },
      { text: "출발" },
      { text: "예방" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15. ",
    detail: "회의에 참석하지 못하면 담당자에게 미리 ______ 주십시오.",
    image: "",
    audio: "",
    options: [
      { text: "알려" },
      { text: "숨겨" },
      { text: "맡겨" },
      { text: "씻어" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16. ",
    detail: "이 지역은 밤에 안개가 짙게 끼므로 운전할 때 앞을 잘 ______야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "나누어" },
      { text: "살펴" },
      { text: "빌려" },
      { text: "접어" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[17-18] 다음질문에답하십시오.",
    num: "17. 곡식이나 원료를 잘게 갈아서 가루로 만드는 기계를 무엇이라고 합니까?",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "분쇄기" },
      { text: "측정기" },
      { text: "건조기" },
      { text: "냉각기" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[17-18] 다음질문에답하십시오.",
    num: "18. 이 글의 중심 생각은 무엇입니까?",
    detail: "요즘 일부 농장에서는 벌을 키워 농작물의 수분을 돕고 있습니다. 벌이 꽃 사이를 이동하면서 꽃가루를 옮기면 열매가 더 잘 맺힐 수 있습니다. 농장에서는 벌이 안전하게 활동할 수 있도록 농약 사용을 줄이고 주변에 다양한 꽃을 심기도 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "농장에서 벌을 보호하고 활용하는 방법" },
      { text: "농작물을 오래 보관하는 방법" },
      { text: "농기계를 정기적으로 수리하는 이유" },
      { text: "꽃을 실내에서 재배하는 방법" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "다음 안내문을 읽고 물음에 답하십시오.",
    num: "19. 이 행사의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-19.webp",
    audio: "",
    options: [
      { text: "어린이만 참가할 수 있습니다." },
      { text: "참가비는 무료입니다." },
      { text: "완성한 작품은 행사 당일 가져갈 수 있습니다." },
      { text: "참가 신청은 행사 당일에만 가능합니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "다음 안내문을 읽고 물음에 답하십시오.",
    num: "20. 이 안내의 내용으로 알 수 있는 것은 무엇입니까?",
    detail: "무인 민원 서류 발급 서비스 안내\n\n주민센터 입구에 설치된 무인 발급기를 이용하면 주민등록등본과 가족관계증명서 등 여러 서류를 발급받을 수 있습니다. 발급기 화면에서 필요한 서류를 선택한 후 본인 확인 절차를 진행하면 됩니다. 일부 서류는 수수료가 있으며, 결제는 현금 또는 카드로 할 수 있습니다. 기기 사용 중 문제가 생기면 옆에 있는 안내 전화로 연락해 주십시오.",
    image: "",
    audio: "",
    options: [
      { text: "모든 서류를 무료로 발급받을 수 있습니다." },
      { text: "서류를 선택한 후 본인 확인을 해야 합니다." },
      { text: "발급기에서는 현금으로만 결제할 수 있습니다." },
      { text: "기기 사용 중 문제가 생기면 직접 수리해야 합니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "21. 다음 단어를 듣고 알맞은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-21.mp3",
    options: [
      { text: "기압" },
      { text: "기업" },
      { text: "기억" },
      { text: "기합" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "22. 다음 문장을 듣고 알맞은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-22.mp3",
    options: [
      { text: "종이 문서는 습기가 많은 곳에 보관하십시오." },
      { text: "종이 문서는 햇빛이 강한 곳에 두십시오." },
      { text: "종이 문서는 습기가 없는 곳에 보관하십시오." },
      { text: "종이 문서는 물에 젖어도 괜찮습니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-03.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-24-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-25-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-25-4.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-27-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-26-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-26-2.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-28-4.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-28-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-28-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-29.mp3",
    options: [
      { text: "접수 창구에 제출하시면 됩니다." },
      { text: "오늘은 날씨가 따뜻합니다." },
      { text: "아직 식사를 하지 않았습니다." },
      { text: "그 가게는 문을 닫았습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-30.mp3",
    options: [
      { text: "오후에는 비가 올 것 같습니다." },
      { text: "참석자 수만큼 준비해 주세요." },
      { text: "저는 어제 그곳에 갔습니다." },
      { text: "회의는 다음 달에 시작합니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-31.mp3",
    options: [
      { text: "네, 그 옷은 새로 산 것입니다." },
      { text: "아니요, 아직 세탁소에 가지 않았습니다." },
      { text: "아니요, 손빨래를 해야 합니다." },
      { text: "네, 오늘은 일찍 퇴근합니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-32.mp3",
    options: [
      { text: "네, 어제부터 일을 시작했습니다." },
      { text: "아니요, 아직 주문하지 않았습니다." },
      { text: "오전에는 사람이 많았습니다." },
      { text: "오후 다섯 시쯤 끝날 예정입니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어질 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-33.mp3",
    options: [
      { text: "그럼 담당자에게 다시 확인해 보겠습니다." },
      { text: "네, 어제 이미 다 먹었습니다." },
      { text: "아니요, 이 옷은 제 것이 아닙니다." },
      { text: "그곳은 지하철역에서 멀지 않습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-34-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-36-1.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-04.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-36-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-36-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
 
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "37. 여자는 무엇을 배우려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-37.mp3",
    options: [
      { text: "도자기를 만드는 방법" },
      { text: "외국어를 말하는 방법" },
      { text: "사진을 편집하는 방법" },
      { text: "악기를 연주하는 방법" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "38. 남자는 왜 약속 시간을 바꾸려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-38.mp3",
    options: [
      { text: "갑자기 몸이 아파서" },
      { text: "다른 지역으로 출장을 가야 해서" },
      { text: "친구를 공항에 데려다줘야 해서" },
      { text: "집에 손님이 와서" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "39. 여자는 남자에게 무엇을 부탁했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-39.mp3",
    options: [
      { text: "택배를 대신 받아 달라고 했습니다." },
      { text: "회의 장소를 예약해 달라고 했습니다." },
      { text: "고장 난 물건을 고쳐 달라고 했습니다." },
      { text: "식당에 전화해 달라고 했습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "40. 남자는 어디에서 일합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-40.mp3",
    options: [
      { text: "동물 보호 센터" },
      { text: "기차역 매표소" },
      { text: "사진관" },
      { text: "기상 관측소" }
    ],
    correct: 3,
    points: 2.5
  }
];