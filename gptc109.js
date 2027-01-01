
const quizMetadata = [

  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-01.webp",
    audio: "",
    options: [
      { text: "여자가 가죽에 구멍을 뚫고 있습니다." },
      { text: "여자가 가죽 표면에 기름을 바르고 있습니다." },
      { text: "여자가 가죽을 물에 담그고 있습니다." },
      { text: "여자가 가죽 조각을 색깔별로 나누고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-02.webp",
    audio: "",
    options: [
      { text: "남자가 나무 바닥에 왁스를 바르고 있습니다." },
      { text: "남자가 나무판의 길이를 재고 있습니다." },
      { text: "남자가 나무 조각을 톱으로 자르고 있습니다." },
      { text: "남자가 나무 상자를 포장하고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-03.webp",
    audio: "",
    options: [
      { text: "여자가 봉투에 우표를 붙이고 있습니다." },
      { text: "여자가 봉투에 풀을 바르고 있습니다." },
      { text: "여자가 봉투에 주소를 쓰고 있습니다." },
      { text: "여자가 봉투를 크기별로 정리하고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-04.webp",
    audio: "",
    options: [
      { text: "남자가 여행 가방의 손잡이를 잡고 있습니다." },
      { text: "남자가 여행 가방의 바퀴를 교체하고 있습니다." },
      { text: "남자가 여행 가방의 무게를 재고 있습니다." },
      { text: "남자가 여행 가방에 이름표를 붙이고 있습니다." }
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
      { text: "이 식당은 음식이 맛있는 <u>데다가</u> 가격도 저렴합니다." },
      { text: "이 식당은 음식이 맛있는 <u>는 데다가</u> 가격도 저렴합니다." },
      { text: "이 식당은 음식이 맛있을 <u>데다가</u> 가격도 저렴합니다." },
      { text: "이 식당은 음식이 맛있어서 <u>데다가</u> 가격도 저렴합니다." }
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
      { text: "동생은 어릴 때부터 피아노를 배우더니 실력이 많이 <u>늘었습니다</u>." },
      { text: "동생은 어릴 때부터 피아노를 배우더니 실력이 많이 <u>늘을습니다</u>." },
      { text: "동생은 어릴 때부터 피아노를 배우더니 실력이 많이 <u>늘고습니다</u>." },
      { text: "동생은 어릴 때부터 피아노를 배우더니 실력이 많이 <u>늘는습니다</u>." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-07.webp",
    audio: "",
    options: [
      { text: "매주 수요일에도 체험실을 이용할 수 있습니다." },
      { text: "예약은 이용일 하루 전에만 할 수 있습니다." },
      { text: "체험실은 만 16세 이상 시민이 이용할 수 있습니다." },
      { text: "체험 비용은 모든 재료에 대해 같습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "8. 다음 중 '항해'와 관계있는 것은 무엇입니까?",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "선박" },
      { text: "재봉틀" },
      { text: "온실" },
      { text: "저울" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "9. 다음 단어의 뜻으로 알맞은 것은 무엇입니까? '퇴적'",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "물체가 열을 받아 녹는 현상" },
      { text: "흙이나 모래 등이 쌓이는 현상" },
      { text: "바람에 의해 물체가 움직이는 현상" },
      { text: "액체가 기체로 변하는 현상" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "10. 다음은 시민들이 가장 관심 있는 환경 교육 주제입니다. 가장 많은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-10.webp",
    audio: "",
    options: [
      { text: "산림 관리" },
      { text: "토양 보호" },
      { text: "대기 오염" },
      { text: "해양 생태계" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11. ",
    detail: "이 기계는 전원을 켠 후 바로 사용하지 말고 표시등이 켜질 때까지 ________.",
    image: "",
    audio: "",
    options: [
      { text: "기다리십시오" },
      { text: "나누십시오" },
      { text: "포장하십시오" },
      { text: "신청하십시오" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12. ",
    detail: "이 지역은 바람이 강하므로 야외에 놓아둔 가벼운 물건이 날아가지 않도록 ________.",
    image: "",
    audio: "",
    options: [
      { text: "말리십시오" },
      { text: "고정하십시오" },
      { text: "빌리십시오" },
      { text: "교환하십시오" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13. ",
    detail: "이 신청서는 작성한 뒤 담당 부서에 직접 ________.",
    image: "",
    audio: "",
    options: [
      { text: "구경해야 합니다" },
      { text: "보관해야 합니다" },
      { text: "제출해야 합니다" },
      { text: "운반해야 합니다" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14. ",
    detail: "이 옷은 색이 빠질 수 있으므로 다른 옷과 함께 ________ 마십시오.",
    image: "",
    audio: "",
    options: [
      { text: "계산하지" },
      { text: "예약하지" },
      { text: "운전하지" },
      { text: "세탁하지" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15. ",
    detail: "공연장에 들어가기 전에 휴대 전화의 소리를 ________ 주십시오.",
    image: "",
    audio: "",
    options: [
      { text: "꺼" },
      { text: "붙여" },
      { text: "섞어" },
      { text: "걸어" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16. ",
    detail: "이 식물은 햇빛이 너무 강하면 잎이 상할 수 있으므로 그늘에서 ________.",
    image: "",
    audio: "",
    options: [
      { text: "씻어야 합니다" },
      { text: "키워야 합니다" },
      { text: "나누어야 합니다" },
      { text: "접어야 합니다" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[17-18] 다음 질문에 답하십시오.",
    num: "17. 물건의 표면에 있는 먼지나 더러운 부분을 문질러 없애는 도구는 무엇입니까?",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "빗자루" },
      { text: "수세미" },
      { text: "자물쇠" },
      { text: "돋보기" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[17-18] 다음 질문에 답하십시오.",
    num: "18. 다음 글의 중심 생각으로 알맞은 것은 무엇입니까?",
    detail: "도시에서는 빗물이 땅속으로 잘 스며들지 못하고 도로와 건물 주변에 고이는 경우가 많습니다. 그래서 건물 주변에 빗물이 통과할 수 있는 바닥재를 사용하거나 작은 빗물 정원을 만들기도 합니다. 이런 방법은 빗물이 한꺼번에 하수도로 흘러가는 것을 줄이고 도시의 물순환에도 도움을 줍니다.",
    image: "",
    audio: "",
    options: [
      { text: "도시에서는 빗물을 모두 하수도로 보내야 한다." },
      { text: "빗물이 땅속으로 스며들 수 있는 환경을 만드는 것이 좋다." },
      { text: "건물 주변에는 식물을 심지 않는 것이 좋다." },
      { text: "빗물 정원은 도로를 넓히기 위해 만든다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "다음 안내문을 읽고 물음에 답하십시오.",
    num: "19. 이 행사의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-19.webp",
    audio: "",
    options: [
      { text: "어린이만 참가할 수 있습니다." },
      { text: "완성한 비누는 행사 당일에 가져갈 수 있습니다." },
      { text: "참가비를 입금해야 예약이 완료됩니다." },
      { text: "포장 용기는 참가자가 직접 준비해야 합니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "다음 글을 읽고 물음에 답하십시오.",
    num: "20. 자동 도서 대출 반납기를 이용하는 방법으로 알맞은 것은 무엇입니까?",
    detail: "자동 도서 대출 반납기는 도서관 직원의 도움 없이 책을 빌리거나 반납할 수 있는 기계입니다. 책을 빌릴 때에는 회원증을 인식시킨 후 화면에서 대출할 책을 확인합니다. 반납할 때에는 책을 반납 투입구에 넣고 화면에 반납 완료 표시가 나타나는지 확인해야 합니다. 책이 정상적으로 인식되지 않으면 직원에게 문의해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "책을 반납할 때에는 투입구에 넣은 뒤 완료 표시를 확인합니다." },
      { text: "책을 빌릴 때에는 현금으로 요금을 내야 합니다." },
      { text: "회원증 없이도 모든 책을 대출할 수 있습니다." },
      { text: "책이 인식되지 않으면 기계를 직접 분해해야 합니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "21. 다음 단어를 듣고 알맞은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-21.mp3",
    options: [
      { text: "바람이 부는 방향" },
      { text: "바람이 부는 속도" },
      { text: "공기 중에 포함된 물의 양" },
      { text: "공기의 온도" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "22. 다음 문장을 듣고 알맞은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-22.mp3",
    options: [
      { text: "용액을 사용한 후에 버리라는 말입니다." },
      { text: "용액을 다른 병에 옮기라는 말입니다." },
      { text: "용액을 쓰기 전에 흔들라는 말입니다." },
      { text: "용액을 햇빛이 드는 곳에 두라는 말입니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-26-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-28-4.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-28-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-23-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-24-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-25-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-23-3.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-28-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-24-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-26-3.webp" },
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
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c08-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-34-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-26-3.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c07-28-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-26-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-28-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-29.mp3",
    options: [
      { text: "복도 끝에 있는 보관함입니다." },
      { text: "어제 오후에 도착했습니다." },
      { text: "창문을 조금 열어 주세요." },
      { text: "저는 아직 식사하지 않았습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-30.mp3",
    options: [
      { text: "그건 다음 달에 시작합니다." },
      { text: "이쪽 종이를 사용하면 됩니다." },
      { text: "오후에는 사람이 적습니다." },
      { text: "아직 주소를 모릅니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-31.mp3",
    options: [
      { text: "주말에는 문을 닫습니다." },
      { text: "저는 그 영화를 보았습니다." },
      { text: "책상 아래에 있습니다." },
      { text: "조금 더 큰 것으로 바꿔 주세요." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-32.mp3",
    options: [
      { text: "그 사람은 제 동료입니다." },
      { text: "아직 결정하지 못했습니다." },
      { text: "오른쪽 문으로 들어가십시오." },
      { text: "오늘은 날씨가 맑습니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어질 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-33.mp3",
    options: [
      { text: "네, 그럼 제가 먼저 확인해 보겠습니다." },
      { text: "아니요, 어제 이미 다녀왔습니다." },
      { text: "네, 오늘은 조금 춥겠습니다." },
      { text: "아니요, 아직 주문하지 않았습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-34-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-34-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-36-1.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-36-1.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-24-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c09-36-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "37. 남자는 무엇을 배우려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-37.mp3",
    options: [
      { text: "요리" },
      { text: "도예" },
      { text: "수영" },
      { text: "사진 촬영" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "38. 여자는 왜 약속 장소에 늦게 도착했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-38.mp3",
    options: [
      { text: "버스를 잘못 타서" },
      { text: "길에서 지갑을 잃어버려서" },
      { text: "건물 안에서 길을 찾지 못해서" },
      { text: "휴대 전화가 고장 나서" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "39. 남자는 여자에게 무엇을 부탁합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-39.mp3",
    options: [
      { text: "식사 예약을 해 달라고 합니다." },
      { text: "회의 자료를 번역해 달라고 합니다." },
      { text: "택배를 대신 받아 달라고 합니다." },
      { text: "자동차를 세차해 달라고 합니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "40. 두 사람은 어디에서 일하고 있습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2027/01/gpt-c9-40.mp3",
    options: [
      { text: "항구" },
      { text: "동물 병원" },
      { text: "호텔" },
      { text: "방송국" }
    ],
    correct: 3,
    points: 2.5
  }
];
