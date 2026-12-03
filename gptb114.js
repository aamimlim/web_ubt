
const quizMetadata = [

  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-01.webp",
    audio: "",
    options: [
      { text: "남자가 나무판을 사포로 다듬고 있습니다." },
      { text: "남자가 나무판에 못을 박고 있습니다." },
      { text: "남자가 나무판에 페인트를 칠하고 있습니다." },
      { text: "남자가 나무판을 자르고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-02.webp",
    audio: "",
    options: [
      { text: "여자가 옷에 단추를 달고 있습니다." },
      { text: "여자가 옷을 다림질하고 있습니다." },
      { text: "여자가 옷을 세탁기에 넣고 있습니다." },
      { text: "여자가 옷을 옷걸이에 걸고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-03.webp",
    audio: "",
    options: [
      { text: "작업자가 상자에 물건을 포장하고 있습니다." },
      { text: "작업자가 상자의 무게를 재고 있습니다." },
      { text: "작업자가 상자에 주소를 쓰고 있습니다." },
      { text: "작업자가 상자를 선반에 올리고 있습니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-04.webp",
    audio: "",
    options: [
      { text: "여자가 화분에 흙을 넣고 있습니다." },
      { text: "여자가 꽃에 물을 주고 있습니다." },
      { text: "여자가 마른 잎을 자르고 있습니다." },
      { text: "여자가 화분을 창문 옆으로 옮기고 있습니다." }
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
      { text: "작업을 시작하기 전에 장비를 <u>확인하면</u> 좋습니다." },
      { text: "작업을 시작하기 전에 장비를 <u>확인해서</u> 좋습니다." },
      { text: "작업을 시작하기 전에 장비를 <u>확인하는데</u> 좋습니다." },
      { text: "작업을 시작하기 전에 장비를 <u>확인하니까</u> 좋습니다." }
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
      { text: "짐이 무거워서 혼자 <u>옮길 수 있어요</u>." },
      { text: "짐이 무거워서 혼자 <u>옮기고 싶어요</u>." },
      { text: "짐이 무거워서 혼자 <u>옮기지 마세요</u>." },
      { text: "짐이 무거워서 혼자 <u>옮기기 어려워요</u>." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "7.",
    detail: "[공구 대여 안내]\n주민 누구나 전동 드릴과 공구 세트를 빌릴 수 있습니다.\n대여할 때 신분증을 보여 주십시오.\n한 번에 최대 3일 동안 사용할 수 있습니다.\n사용한 공구는 깨끗하게 닦아서 반납해 주십시오.",
    image: "",
    audio: "",
    options: [
      { text: "공구를 빌릴 때 신분증이 필요합니다." },
      { text: "공구는 한 달 동안 빌릴 수 있습니다." },
      { text: "공구를 사용한 후에는 직접 구입해야 합니다." },
      { text: "공구는 주민이 아닌 사람만 빌릴 수 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "8.",
    detail: "[도서관 컴퓨터실 이용 안내]\n컴퓨터실은 오전 9시부터 오후 6시까지 이용할 수 있습니다.\n한 사람은 하루에 한 시간씩 사용할 수 있습니다.\n이용하려면 안내 데스크에서 번호표를 받으십시오.\n음식물은 컴퓨터실 안으로 가져오지 마십시오.",
    image: "",
    audio: "",
    options: [
      { text: "컴퓨터실은 밤 10시까지 이용할 수 있습니다." },
      { text: "컴퓨터를 이용하려면 번호표를 받아야 합니다." },
      { text: "한 사람은 하루에 세 시간씩 이용할 수 있습니다." },
      { text: "컴퓨터실에서 음식을 먹어도 됩니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "9.",
    detail: "[농산물 직거래 장터 안내]\n이번 주 토요일 오전 10시부터 오후 4시까지 장터가 열립니다.\n지역 농민들이 직접 재배한 채소와 과일을 판매합니다.\n장터에서는 현금과 카드로 결제할 수 있습니다.\n장바구니를 가져오시면 비닐봉지를 줄일 수 있습니다.",
    image: "",
    audio: "",
    options: [
      { text: "장터는 일요일에만 열립니다." },
      { text: "장터에서는 수입 식품만 판매합니다." },
      { text: "장터에서 카드로 결제할 수 있습니다." },
      { text: "장터에서는 비닐봉지를 반드시 사용해야 합니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "10.",
    detail: "[기숙사 세탁실 이용 안내]\n세탁기는 오전 6시부터 밤 11시까지 사용할 수 있습니다.\n세탁이 끝나면 세탁물을 바로 꺼내 주십시오.\n다른 사람의 세탁물을 임의로 꺼내지 마십시오.\n세탁실을 사용한 후에는 주변을 깨끗하게 정리해 주십시오.",
    image: "",
    audio: "",
    options: [
      { text: "세탁기는 밤 12시까지 사용할 수 있습니다." },
      { text: "세탁이 끝난 옷은 세탁기에 그대로 두어도 됩니다." },
      { text: "다른 사람의 세탁물을 꺼내도 됩니다." },
      { text: "세탁이 끝나면 세탁물을 바로 꺼내야 합니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11.",
    detail: "회의가 시작되기 전에 필요한 자료를 ______ 준비했습니다.",
    image: "",
    audio: "",
    options: [
      { text: "벌써" },
      { text: "미리" },
      { text: "갑자기" },
      { text: "아직" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12.",
    detail: "바닥에 물이 있어서 매우 ______ 조심해서 걸어야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "미끄러우니까" },
      { text: "복잡하니까" },
      { text: "따뜻하니까" },
      { text: "조용하니까" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13.",
    detail: "물건을 교환하려면 구입한 ______를 가지고 와야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "계산서" },
      { text: "초대장" },
      { text: "영수증" },
      { text: "시간표" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14.",
    detail: "이 기계는 사용하기 전에 설명서를 잘 ______ 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "읽어야" },
      { text: "읽으면서" },
      { text: "읽더라도" },
      { text: "읽다가" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15.",
    detail: "버스가 곧 출발하니까 승차권을 ______ 보여 주세요.",
    image: "",
    audio: "",
    options: [
      { text: "천천히" },
      { text: "조용히" },
      { text: "간단히" },
      { text: "빨리" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[11~16] 다음 문장의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16.",
    detail: "이 지역은 겨울에 눈이 많이 오기 때문에 길이 ______ 수 있습니다.",
    image: "",
    audio: "",
    options: [
      { text: "미끄러울" },
      { text: "시원할" },
      { text: "가벼울" },
      { text: "부드러울" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "17. 다음 단어와 관계있는 것은 무엇입니까?",
    detail: "빗자루, 쓰레받기, 걸레, 먼지",
    image: "",
    audio: "",
    options: [
      { text: "청소" },
      { text: "요리" },
      { text: "운동" },
      { text: "운전" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "18. 다음 단어와 비슷한 말은 무엇입니까?",
    detail: "고치다",
    image: "",
    audio: "",
    options: [
      { text: "빌리다" },
      { text: "수리하다" },
      { text: "버리다" },
      { text: "나누다" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[19~20] 다음 글을 읽고 물음에 답하십시오.",
    num: "19.",
    detail: "우리 동네에는 작은 체육 공원이 있습니다. 아침마다 많은 주민들이 이곳에서 운동을 합니다. 공원에는 걷기 길과 운동 기구가 있고, 누구나 무료로 이용할 수 있습니다. 운동 기구를 사용한 후에는 다음 사람을 위해 깨끗하게 정리해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "공원은 회원만 이용할 수 있습니다." },
      { text: "공원에는 운동 기구가 있습니다." },
      { text: "공원에서는 음식을 판매합니다." },
      { text: "운동 기구를 사용하려면 돈을 내야 합니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[19~20] 다음 글을 읽고 물음에 답하십시오.",
    num: "20.",
    detail: "민수 씨는 요즘 돈을 모으기 위해 매일 가계부를 씁니다. 물건을 사면 가격을 기록하고, 한 달 동안 어디에 돈을 많이 썼는지 확인합니다. 불필요한 지출을 줄이기 위해 외식을 줄이고 점심 도시락을 준비하기 시작했습니다.",
    image: "",
    audio: "",
    options: [
      { text: "민수 씨는 매일 운동을 합니다." },
      { text: "민수 씨는 물건을 많이 구입합니다." },
      { text: "민수 씨는 지출을 줄이려고 노력합니다." },
      { text: "민수 씨는 매일 식당에서 점심을 먹습니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[21~22] 들은 것을 고르십시오.",
    num: "21.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-21.mp3",
    options: [
      { text: "보관" },
      { text: "교환" },
      { text: "고장" },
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
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-22.mp3",
    options: [
      { text: "작업이 끝난 후에 장비를 확인해 주세요." },
      { text: "작업을 시작하기 전에 장비를 확인해 주세요." },
      { text: "작업을 시작한 후에 장비를 옮겨 주세요." },
      { text: "작업이 끝나기 전에 장비를 정리해 주세요." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/10/gpt19-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/10/gpt20-24-4.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/10/gpt17-23-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/10/gpt17-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/10/gpt17-23-3.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b6-24-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-28-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b6-26-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-25-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b5-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-25-4.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-28-4.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-28-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-35-1.webp" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-29.mp3",
    options: [
      { text: "네, 안내 데스크에 맡겼습니다." },
      { text: "아니요, 아직 출발하지 않았습니다." },
      { text: "네, 다음 주에 다시 오겠습니다." },
      { text: "아니요, 주소를 바꾸지 않았습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-30.mp3",
    options: [
      { text: "네, 오른쪽 문으로 들어가세요." },
      { text: "오후 세 시에 시작합니다." },
      { text: "아니요, 아직 주문하지 않았습니다." },
      { text: "책상 위에 놓아 주세요." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-31.mp3",
    options: [
      { text: "네, 두 장만 복사해 주세요." },
      { text: "아니요, 아직 도착하지 않았습니다." },
      { text: "창고 안쪽에 보관하면 됩니다." },
      { text: "이번 주에는 쉬지 않습니다." }
    ],
    correct: 2,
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
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-33.mp3",
    options: [
      { text: "네, 제가 사용 방법을 알려 드릴게요." },
      { text: "아니요, 오늘은 비가 오지 않습니다." },
      { text: "저는 어제 시장에 다녀왔습니다." },
      { text: "네, 버스 정류장은 길 건너편에 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-36-1.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-35-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-28-1.webp" },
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
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-37.mp3",
    options: [
      { text: "휴대 전화를 수리하려고 합니다." },
      { text: "새 휴대 전화를 사려고 합니다." },
      { text: "휴대 전화 요금을 내려고 합니다." },
      { text: "휴대 전화 사용법을 배우려고 합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "38. 여자는 왜 약속 시간에 늦었습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-38.mp3",
    options: [
      { text: "버스를 잘못 탔기 때문입니다." },
      { text: "길에서 친구를 만났기 때문입니다." },
      { text: "갑자기 비가 많이 왔기 때문입니다." },
      { text: "은행에서 오래 기다렸기 때문입니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "39. 두 사람은 언제 만나기로 했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-39.mp3",
    options: [
      { text: "오늘 오후 두 시" },
      { text: "내일 오전 열한 시" },
      { text: "내일 오후 네 시" },
      { text: "모레 오전 열 시" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "40. 여자는 무엇을 확인하고 있습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-40.mp3",
    options: [
      { text: "기차 출발 시간" },
      { text: "회의 장소" },
      { text: "택배 도착 날짜" },
      { text: "병원 진료 시간" }
    ],
    correct: 2,
    points: 2.5
  }
];