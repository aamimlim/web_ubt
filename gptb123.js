const quizMetadata = [

  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-01.webp",
    audio: "",
    options: [
      { text: "여자가 가위의 날을 갈고 있습니다." },
      { text: "여자가 천을 자르고 있습니다." },
      { text: "여자가 실을 바늘에 꿰고 있습니다." },
      { text: "여자가 옷에 단추를 달고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-02.webp",
    audio: "",
    options: [
      { text: "남자가 체스판 위에 말을 놓고 있습니다." },
      { text: "남자가 카드를 섞고 있습니다." },
      { text: "남자가 주사위를 던지고 있습니다." },
      { text: "남자가 퍼즐을 맞추고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-03.webp",
    audio: "",
    options: [
      { text: "남자가 씨앗을 봉투에 나누어 담고 있습니다." },
      { text: "남자가 화분에 흙을 넣고 있습니다." },
      { text: "남자가 나뭇가지를 자르고 있습니다." },
      { text: "남자가 꽃에 물을 주고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-04.webp",
    audio: "",
    options: [
      { text: "여자가 문에 손잡이를 설치하고 있습니다." },
      { text: "여자가 창문을 닦고 있습니다." },
      { text: "여자가 벽에 시계를 걸고 있습니다." },
      { text: "여자가 바닥에 카펫을 깔고 있습니다." }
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
      { text: "연습을 많이 할<u>수록</u> 실력이 좋아집니다." },
      { text: "연습을 많이 하<u>을수록</u> 실력이 좋아집니다." },
      { text: "연습을 많이 하<u>는수록</u> 실력이 좋아집니다." },
      { text: "연습을 많이 하<u>ㄹ수록</u> 실력이 좋아집니다." }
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
      { text: "기계가 고장 나는 바람에 작업을 <u>멈췄습니다</u>." },
      { text: "기계가 고장 나는 바람에 작업을 <u>멈추겠습니다만</u>." },
      { text: "기계가 고장 나는 바람에 작업을 <u>멈추도록</u>." },
      { text: "기계가 고장 나는 바람에 작업을 <u>멈춘다면</u>." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-07.webp",
    audio: "",
    options: [
      { text: "매주 월요일에 수영장을 이용할 수 없습니다." },
      { text: "수영장 안에서 음식을 먹을 수 있습니다." },
      { text: "자유 수영은 저녁에도 할 수 있습니다." },
      { text: "청소년 이용 요금은 성인보다 비쌉니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "8. 현미경과 관련 있는 것은 무엇입니까?",
    detail: "단어: 현미경",
    image: "",
    audio: "",
    options: [
      { text: "멀리 있는 소리를 크게 듣는 기구입니다." },
      { text: "작은 물체를 크게 관찰하는 기구입니다." },
      { text: "물체의 무게를 정확하게 재는 기구입니다." },
      { text: "온도를 일정하게 유지하는 기구입니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "9. 방음에 대한 설명으로 알맞은 것은 무엇입니까?",
    detail: "방음",
    image: "",
    audio: "",
    options: [
      { text: "실내의 온도를 낮추는 것입니다." },
      { text: "공기 중의 먼지를 없애는 것입니다." },
      { text: "빛이 들어오는 것을 막는 것입니다." },
      { text: "소리가 밖으로 나가거나 안으로 들어오는 것을 줄이는 것입니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "10. 위 그래프의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-10.webp",
    audio: "",
    options: [
      { text: "세탁에 사용하는 물은 전체의 20%입니다." },
      { text: "샤워에 사용하는 물이 가장 많습니다." },
      { text: "화장실에서 사용하는 물이 설거지보다 많습니다." },
      { text: "기타 용도로 사용하는 물은 10%입니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11.",
    detail: "도서관에서 책을 빌리려면 회원증을 ______ 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "제시해야" },
      { text: "수리해야" },
      { text: "교환해야" },
      { text: "포장해야" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12.",
    detail: "이 지역은 밤에 기온이 많이 내려가므로 수도관이 얼지 않도록 ______ 해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "보호" },
      { text: "구경" },
      { text: "계산" },
      { text: "신고" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13.",
    detail: "제품을 구입한 날짜를 확인하려면 먼저 ______를 살펴보십시오.",
    image: "",
    audio: "",
    options: [
      { text: "영수증" },
      { text: "초대장" },
      { text: "시간표" },
      { text: "지도" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14.",
    detail: "이 박물관에서는 전시품을 보호하기 위해 사진 촬영을 ______ 있습니다.",
    image: "",
    audio: "",
    options: [
      { text: "금지하고" },
      { text: "부탁하고" },
      { text: "기대하고" },
      { text: "연습하고" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15.",
    detail: "계약서에 서명하기 전에 내용을 충분히 ______ 보십시오.",
    image: "",
    audio: "",
    options: [
      { text: "검토해" },
      { text: "배달해" },
      { text: "운전해" },
      { text: "청소해" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16.",
    detail: "공사가 끝난 도로에는 새로운 교통 ______을 설치했습니다.",
    image: "",
    audio: "",
    options: [
      { text: "표지판" },
      { text: "식탁" },
      { text: "침대" },
      { text: "우편함" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "17.",
    detail: "물건이나 시설을 사용하기 전에 필요한 돈을 미리 맡겨 두는 금액입니다. 계약이 끝나면 정해진 조건에 따라 돌려받을 수 있습니다.",
    image: "",
    audio: "",
    options: [
      { text: "보증금" },
      { text: "월급" },
      { text: "세금" },
      { text: "수수료" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[17~18] 다음 글을 읽고 중심 생각을 고르십시오.",
    num: "18.",
    detail: "요즘 여러 회사에서 직원들이 출근하지 않고 집에서 일할 수 있는 제도를 운영하고 있습니다. 직원들은 출퇴근 시간을 줄일 수 있고, 회사는 사무실 운영 비용을 절약할 수 있습니다. 하지만 업무 내용을 정확하게 전달하고 정해진 시간에 연락하는 것이 중요합니다.",
    image: "",
    audio: "",
    options: [
      { text: "사무실을 새로 만드는 방법" },
      { text: "직원들의 출퇴근 교통수단" },
      { text: "재택근무의 장점과 주의할 점" },
      { text: "회사에서 사용하는 사무용품" }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[19~20] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
    num: "19.",
    detail: ".",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-19.webp",
    audio: "",
    options: [
      { text: "행사는 오전에 두 시간 동안 진행됩니다." },
      { text: "비가 와도 행사는 예정대로 진행됩니다." },
      { text: "참가 신청은 행사 당일에만 할 수 있습니다." },
      { text: "날씨가 좋지 않으면 행사가 취소될 수 있습니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[19~20] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
    num: "20.",
    detail: "일부 건물에서는 실내 공기를 깨끗하게 유지하기 위해 환기 장치를 사용합니다. 환기 장치는 실내의 오래된 공기를 밖으로 내보내고 외부의 신선한 공기를 들어오게 합니다. 장치를 오랫동안 사용하면 필터에 먼지가 쌓일 수 있으므로 정기적으로 확인하고 청소해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "환기 장치는 실내의 공기를 바꾸는 데 도움이 됩니다." },
      { text: "환기 장치의 필터는 청소할 필요가 없습니다." },
      { text: "환기 장치는 실내의 온도만 조절합니다." },
      { text: "외부 공기는 항상 실내 공기보다 더럽습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "21.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-21.mp3",
    options: [
      { text: "방송" },
      { text: "방수" },
      { text: "방문" },
      { text: "반수" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "22.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-22.mp3",
    options: [
      { text: "작업이 끝난 뒤 안전모를 정리하라는 말입니다." },
      { text: "안전모를 다른 사람에게 빌려주라는 말입니다." },
      { text: "작업 전에 안전모의 끈을 확인하라는 말입니다." },
      { text: "안전모를 착용하지 말라는 말입니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-23.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-26-3.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-24.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-04.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-25.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt24-04.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-27-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-24-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-26.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-27.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-08.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-23-2.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-24-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-28.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-34-2.webp" }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-29.mp3",
    options: [
      { text: "네, 이 칸에 찍어 주시면 됩니다." },
      { text: "아니요, 서류를 어제 받았습니다." },
      { text: "도장은 책상 아래에 있습니다." },
      { text: "서류를 세 장 복사했습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-30.mp3",
    options: [
      { text: "엘리베이터가 아주 빠릅니다." },
      { text: "모두 두 대가 있습니다." },
      { text: "오른쪽 복도로 가십시오." },
      { text: "건물은 작년에 완공되었습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-31.mp3",
    options: [
      { text: "신발은 현관에 놓아 두었습니다." },
      { text: "오늘은 날씨가 좋습니다." },
      { text: "네, 원하시는 사이즈가 있는지 확인해 드리겠습니다." },
      { text: "저는 운동화를 자주 신습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-32.mp3",
    options: [
      { text: "회의실은 3층에 있습니다." },
      { text: "자료를 어제 읽었습니다." },
      { text: "회의는 한 시간 정도 걸립니다." },
      { text: "참석자가 열 명이니 열 부 준비해 주세요." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어지는 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-33.mp3",
    options: [
      { text: "네, 지금 닫겠습니다." },
      { text: "네, 창문을 새로 샀습니다." },
      { text: "아니요, 바람이 어제 불었습니다." },
      { text: "창문은 복도 끝에 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-34-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-35-4.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-35-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-25-4.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-36-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "37. 여자는 무엇을 하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-37.mp3",
    options: [
      { text: "자전거를 빌리려고 합니다." },
      { text: "자전거를 수리하려고 합니다." },
      { text: "자전거를 판매하려고 합니다." },
      { text: "자전거를 다른 곳으로 옮기려고 합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "38. 남자는 왜 약속 시간에 늦었습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-38.mp3",
    options: [
      { text: "버스를 잘못 탔기 때문에" },
      { text: "도로 공사로 차가 막혔기 때문에" },
      { text: "약속 장소를 찾지 못했기 때문에" },
      { text: "휴대전화를 수리했기 때문에" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "39. 두 사람은 무엇을 준비하기로 했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-39.mp3",
    options: [
      { text: "운동복과 운동화" },
      { text: "음식과 음료수" },
      { text: "카메라와 촬영 장비" },
      { text: "책과 필기도구" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "40. 여자는 왜 오늘 약속에 갈 수 없습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-40.mp3",
    options: [
      { text: "가족 모임이 있어서" },
      { text: "몸이 아파서" },
      { text: "다른 지역으로 출장을 가야 해서" },
      { text: "회사에서 급한 업무를 해야 해서" }
    ],
    correct: 3,
    points: 2.5
  }
];