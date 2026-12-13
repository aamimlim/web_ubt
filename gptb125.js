const quizMetadata = [
 
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-01.webp",
    audio: "",
    options: [
      { text: "남자가 카메라 렌즈를 닦고 있습니다." },
      { text: "남자가 카메라 초점을 맞추고 있습니다." },
      { text: "남자가 사진을 인쇄하고 있습니다." },
      { text: "남자가 카메라 배터리를 교체하고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-02.webp",
    audio: "",
    options: [
      { text: "여자가 컵에 얼음을 넣고 있습니다." },
      { text: "여자가 냄비에 물을 끓이고 있습니다." },
      { text: "여자가 보온병에 뜨거운 물을 붓고 있습니다." },
      { text: "여자가 물병을 냉장고에 넣고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-03.webp",
    audio: "",
    options: [
      { text: "남자가 벽에 시계를 걸고 있습니다." },
      { text: "남자가 벽에 그림을 붙이고 있습니다." },
      { text: "남자가 달력에 날짜를 표시하고 있습니다." },
      { text: "남자가 오래된 달력을 바꾸고 있습니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-04.webp",
    audio: "",
    options: [
      { text: "여자가 식물 이름표를 확인하고 있습니다." },
      { text: "여자가 화분에 흙을 넣고 있습니다." },
      { text: "여자가 꽃을 가위로 자르고 있습니다." },
      { text: "여자가 화분을 선반에 올리고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[5~6] 다음 중 밑줄 친 부분이 맞는 것은 무엇입니까?",
    num: "5.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "날씨가 추워서 옷을 <u>두껍게 입었어요</u>." },
      { text: "날씨가 추워서 옷을 <u>두껍게 입을게요</u> 어제." },
      { text: "날씨가 추워서 옷을 <u>두껍게 입는</u> 어제." },
      { text: "날씨가 추워서 옷을 <u>두껍게 입으면</u> 어제." }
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
      { text: "회의가 끝나자마자 집에 <u>돌아가고 싶어요</u>." },
      { text: "회의가 끝나자마자 집에 <u>돌아간 싶어요</u>." },
      { text: "회의가 끝나자마자 집에 <u>돌아가서 싶어요</u>." },
      { text: "회의가 끝나자마자 집에 <u>돌아가면 싶어요</u>." }
    ],
    correct: 0,
    points: 2.5
  },


  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-07.webp",
    audio: "",
    options: [
      { text: "매주 월요일에 체육관을 이용할 수 없습니다." },
      { text: "운동화와 라켓을 안내 데스크에서 빌려 줍니다." },
      { text: "한 시간 이용 요금은 2,000원입니다." },
      { text: "셔틀콕은 사용한 후 가지고 가야 합니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "8. 돋보기와 관련 있는 것은 무엇입니까?",
    detail: "돋보기",
    image: "",
    audio: "",
    options: [
      { text: "작은 글씨를 크게 볼 때 사용합니다." },
      { text: "물건의 무게를 잴 때 사용합니다." },
      { text: "온도를 확인할 때 사용합니다." },
      { text: "소리를 크게 들을 때 사용합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "9. '환불'에 대한 설명으로 알맞은 것은 무엇입니까?",
    detail: "환불",
    image: "",
    audio: "",
    options: [
      { text: "물건을 다른 물건으로 바꾸는 것입니다." },
      { text: "물건을 주문하고 기다리는 것입니다." },
      { text: "물건의 값을 미리 지불하는 것입니다." },
      { text: "산 물건을 돌려주고 돈을 받는 것입니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "10. 위 그래프의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-10.webp",
    audio: "",
    options: [
      { text: "아침에 운동하는 사람은 저녁보다 많습니다." },
  { text: "오후에 운동하는 사람이 가장 많습니다." },
  { text: "밤늦게 운동하는 사람은 점심시간보다 많습니다." },
  { text: "저녁에 운동하는 사람이 가장 많습니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11. 신청서를 제출하기 전에 내용을 다시 ________.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "확인해야 합니다" },
      { text: "출발해야 합니다" },
      { text: "포장해야 합니다" },
      { text: "연습해야 합니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12. 이 기계는 사용 방법이 복잡하니까 설명서를 ________.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "버리십시오" },
      { text: "읽어 보십시오" },
      { text: "접어 놓으십시오" },
      { text: "숨기십시오" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13. 이 상품은 색깔이 마음에 들지 않아서 다른 색으로 ________.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "예약하려고 합니다" },
      { text: "수리하려고 합니다" },
      { text: "교환하려고 합니다" },
      { text: "배달하려고 합니다" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14. 도서관에서는 다른 사람에게 방해가 되지 않도록 ________.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "큰 소리로 말해야 합니다" },
      { text: "음식을 먹어야 합니다" },
      { text: "전화를 오래 해야 합니다" },
      { text: "조용히 해야 합니다" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15. 이 지역은 겨울에 눈이 많이 오기 때문에 자동차에 ________을 준비하는 것이 좋습니다.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "선글라스" },
      { text: "체인" },
      { text: "우산" },
      { text: "수영복" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16. 작업이 끝난 후에는 사용한 장비를 원래 ________에 놓아야 합니다.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "자리" },
      { text: "시간" },
      { text: "방향" },
      { text: "순서" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[17~18] 다음 글을 읽고 물음에 답하십시오.",
    num: "17. 다음 설명에 알맞은 단어를 고르십시오.",
    detail: "물건이나 시설이 바람이 들어오지 않도록 막아 주는 성질입니다. 겨울철 창문이나 문에 이 기능이 있으면 실내 온도를 따뜻하게 유지하는 데 도움이 됩니다.",
    image: "",
    audio: "",
    options: [
      { text: "방수" },
      { text: "방음" },
      { text: "방풍" },
      { text: "방진" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[17~18] 다음 글을 읽고 물음에 답하십시오.",
    num: "18. 이 글의 중심 생각으로 알맞은 것을 고르십시오.",
    detail: "요즘에는 반려동물을 돌보는 봉사 활동에 참여하는 사람들이 늘고 있습니다. 봉사자들은 보호소에서 동물에게 먹이를 주고, 생활 공간을 정리하며, 산책을 도와줍니다. 이러한 활동은 동물들이 건강하게 지내는 데 도움이 됩니다. 봉사자들도 생명을 존중하는 마음을 배울 수 있습니다.",
    image: "",
    audio: "",
    options: [
      { text: "반려동물 봉사 활동의 좋은 점" },
      { text: "반려동물을 키우는 데 필요한 비용" },
      { text: "동물 병원을 선택하는 방법" },
      { text: "반려동물 사료를 만드는 과정" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[19~20] 다음 글을 읽고 물음에 답하십시오.",
    num: "19. 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-19.webp",
    audio: "",
    options: [
      { text: "참가하려면 현장에서 참가비를 내야 합니다." },
      { text: "비가 오면 행사가 취소됩니다." },
      { text: "행사 시작 후에 도착해도 괜찮습니다." },
      { text: "비가 오면 실내에서 행사를 진행합니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[19~20] 다음 글을 읽고 물음에 답하십시오.",
    num: "20. 이 글의 내용과 같은 것은 무엇입니까?",
    detail: "스마트팜에서는 센서를 이용해 온도와 습도, 햇빛의 양 등을 확인합니다. 농부는 센서가 보내는 정보를 보고 작물에 필요한 물과 영양분을 조절할 수 있습니다. 이렇게 하면 작물이 자라기 좋은 환경을 만들 수 있고, 물과 에너지도 효율적으로 사용할 수 있습니다. 하지만 장비를 제대로 관리하지 않으면 정보가 정확하지 않을 수 있으므로 정기적으로 점검해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "스마트팜에서는 모든 일을 사람이 직접 해야 합니다." },
      { text: "센서 정보는 작물 관리에 도움이 됩니다." },
      { text: "스마트팜에서는 물과 에너지를 많이 사용해야 합니다." },
      { text: "센서는 한 번 설치하면 점검할 필요가 없습니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "21. 들은 단어와 같은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-21.mp3",
    options: [
      { text: "완성재" },
      { text: "완충재" },
      { text: "완전제" },
      { text: "완성제" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "22. 들은 문장과 같은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-22.mp3",
    options: [
      { text: "작업복을 세탁하기 전에 건조실에 두십시오." },
      { text: "작업복을 세탁한 후 건조실에 걸어 두십시오." },
      { text: "작업복을 건조한 후 세탁실에 놓으십시오." },
      { text: "작업복을 세탁한 후 개인 사물함에 넣으십시오." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 내용과 관계있는 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-03.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 내용과 관계있는 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-02.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 내용과 관계있는 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-25-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 내용과 관계있는 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-27-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-02.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 내용과 관계있는 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-27-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b6-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-26-2.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 내용과 관계있는 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-28-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-29.mp3",
    options: [
      { text: "네, 안내 데스크에서 신청하시면 됩니다." },
      { text: "아니요, 어제 모두 반납했습니다." },
      { text: "저는 매주 수요일에 운동합니다." },
      { text: "그 건물은 공사 중입니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-30.mp3",
    options: [
      { text: "네, 다음 정류장에서 내리세요." },
      { text: "아니요, 아직 주문하지 않았습니다." },
      { text: "네, 조금 더 큰 사이즈로 주세요." },
      { text: "오른쪽에 있는 계단을 이용하세요." }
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
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-32.mp3",
    options: [
      { text: "네, 현금으로 계산하겠습니다." },
      { text: "아니요, 오늘은 문을 닫습니다." },
      { text: "오전 아홉 시에 만났습니다." },
      { text: "저쪽에 있는 의자입니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어지는 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-33.mp3",
    options: [
      { text: "네, 어디에 보관하면 될까요?" },
      { text: "네, 어제 이미 다 먹었습니다." },
      { text: "아니요, 아직 출발하지 않았습니다." },
      { text: "네, 다음 주에 수리하겠습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b5-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-34-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-34-2.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-35-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-34-2.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-34-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-36-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "37. 남자는 무엇을 하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-37.mp3",
    options: [
      { text: "안내문을 다시 인쇄하려고 합니다." },
      { text: "이해되지 않는 부분을 표시하려고 합니다." },
      { text: "안내문을 다른 사람에게 전달하려고 합니다." },
      { text: "안내문을 작성한 사람을 찾으려고 합니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "38. 여자는 왜 약속을 변경했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-38.mp3",
    options: [
      { text: "몸이 아파서" },
      { text: "가족을 만나야 해서" },
      { text: "회사에서 손님을 만나야 해서" },
      { text: "출장을 가야 해서" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "39. 두 사람은 언제 다시 연락하기로 했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-39.mp3",
    options: [
      { text: "오전 열 시" },
      { text: "정오" },
      { text: "오후 두 시" },
      { text: "오후 네 시" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "40. 남자는 무엇을 걱정하고 있습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-40.mp3",
    options: [
      { text: "컴퓨터 화면이 깨질까 봐" },
      { text: "중요한 파일을 잘못 지울까 봐" },
      { text: "인터넷 연결이 끊길까 봐" },
      { text: "컴퓨터 전원이 꺼질까 봐" }
    ],
    correct: 1,
    points: 2.5
  }
];