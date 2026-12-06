const quizMetadata = [
  {
    text: "[1~4] 다음 그림을 보고 맞는 단어나 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-01.webp",
    audio: "",
    options: [
      { text: "망원경입니다." },
      { text: "현미경입니다." },
      { text: "카메라입니다." },
      { text: "쌍안경입니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 단어나 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-02.webp",
    audio: "",
    options: [
      { text: "배를 타고 있습니다." },
      { text: "자전거를 타고 있습니다." },
      { text: "말을 타고 있습니다." },
      { text: "스케이트를 타고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 단어나 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-03.webp",
    audio: "",
    options: [
      { text: "벽에 그림을 걸고 있습니다." },
      { text: "창문에 커튼을 달고 있습니다." },
      { text: "바닥에 카펫을 깔고 있습니다." },
      { text: "책상 위에 꽃병을 놓고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 단어나 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-04.webp",
    audio: "",
    options: [
      { text: "사진을 찍지 마십시오." },
      { text: "음식을 가지고 들어오지 마십시오." },
      { text: "휴대 전화를 사용하지 마십시오." },
      { text: "손으로 만지지 마십시오." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[5~6] 다음 중 밑줄 친 부분이 맞는 것은 무엇입니까?",
    num: "5.",
    detail: "",
    audio: "",
    options: [
      { text: "비가 오<u>니까</u> 우산을 가져가세요." },
      { text: "친구를 만나<u>아서</u> 영화를 봤어요." },
      { text: "한국에 살<u>으면</u> 한국어를 배웁니다." },
      { text: "음식을 먹<u>고서</u> 싶습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[5~6] 다음 중 밑줄 친 부분이 맞는 것은 무엇입니까?",
    num: "6.",
    detail: "",
    audio: "",
    options: [
      { text: "저는 매일 수영을 하<u>려고</u> 합니다." },
      { text: "어제 친구에게 편지를 보내<u>았어요</u>." },
      { text: "시간이 있<u>지만</u> 도와주세요." },
      { text: "날씨가 춥<u>어서</u> 코트를 입을 거예요." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "7. 이 천문대는 언제 문을 닫습니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-07.webp",
    audio: "",
    options: [
      { text: "매주 월요일입니다." },
      { text: "매주 화요일입니다." },
      { text: "매주 토요일입니다." },
      { text: "매주 일요일입니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "8. 다음 단어와 관계있는 것은 무엇입니까?",
    detail: "재봉",
    audio: "",
    options: [
      { text: "실과 바늘" },
      { text: "삽과 괭이" },
      { text: "냄비와 국자" },
      { text: "붓과 물감" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "9. 다음 단어에 대한 설명으로 맞는 것은 무엇입니까?",
    detail: "온실",
    audio: "",
    options: [
      { text: "물고기를 기르는 곳입니다." },
      { text: "자동차를 수리하는 곳입니다." },
      { text: "식물을 추위로부터 보호하며 기르는 곳입니다." },
      { text: "곡식을 말리고 보관하는 곳입니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
    num: "10. 한국의 주요 발전 에너지원에 대한 설명으로 맞는 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-10.webp",
    audio: "",
    options: [
      { text: "수력 발전의 비율이 가장 높습니다." },
      { text: "석탄 발전은 천연가스보다 비율이 높습니다." },
      { text: "태양광·풍력은 수력보다 비율이 높습니다." },
      { text: "원자력 발전은 전체의 절반 이상입니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11.",
    detail: "급여 지급 방법: __________",
    audio: "",
    options: [
      { text: "가족 모임" },
      { text: "통장 입금" },
      { text: "출근 시간" },
      { text: "휴게 시간" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12.",
    detail: "이 옷은 너무 작습니다. 조금 더 큰 것으로 __________ 주세요.",
    audio: "",
    options: [
      { text: "바꾸어" },
      { text: "나누어" },
      { text: "빌려서" },
      { text: "붙여서" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13.",
    detail: "기계에 문제가 생기면 혼자 고치지 말고 담당자에게 __________.",
    audio: "",
    options: [
      { text: "신청하십시오" },
      { text: "연락하십시오" },
      { text: "출발하십시오" },
      { text: "계산하십시오" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14.",
    detail: "이 지역은 밤에 기온이 많이 내려갑니다. 외출할 때 따뜻하게 __________.",
    audio: "",
    options: [
      { text: "입으십시오" },
      { text: "벗으십시오" },
      { text: "씻으십시오" },
      { text: "접으십시오" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15.",
    detail: "새로운 기술을 배우려면 꾸준히 연습하는 것이 __________.",
    audio: "",
    options: [
      { text: "위험합니다" },
      { text: "복잡합니다" },
      { text: "필요합니다" },
      { text: "불편합니다" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16.",
    detail: "이 기계는 사용 방법이 간단해서 누구나 쉽게 __________ 수 있습니다.",
    audio: "",
    options: [
      { text: "사용할" },
      { text: "사용하고" },
      { text: "사용하면" },
      { text: "사용해서" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[17~18] 다음 글을 읽고 물음에 답하십시오.",
    num: "17. 다음 설명에 알맞은 어휘를 고르십시오.",
    detail: "나무의 표면을 매끄럽게 만들 때 사용하는 도구입니다. 나무를 깎아서 평평하게 다듬을 수 있습니다.",
    audio: "",
    options: [
      { text: "망치" },
      { text: "대패" },
      { text: "톱" },
      { text: "드라이버" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[17~18] 다음 글을 읽고 물음에 답하십시오.",
    num: "18. 다음 글을 읽고 무엇에 대한 글인지 고르십시오.",
    detail: "한국에서는 봄이 되면 여러 지역에서 꽃 축제가 열립니다. 축제장에는 다양한 꽃이 전시되고 공연이나 체험 행사도 마련됩니다. 사람들은 가족이나 친구와 함께 축제에 가서 사진을 찍고 즐거운 시간을 보냅니다.",
    audio: "",
    options: [
      { text: "한국의 꽃 축제" },
      { text: "한국의 전통 음식" },
      { text: "한국의 대중교통" },
      { text: "한국의 주거 문화" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[19~20] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
    num: "19.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-19.webp",
    audio: "",
    options: [
      { text: "상담은 매주 목요일에 진행됩니다." },
      { text: "상담을 받으려면 미리 예약해야 합니다." },
      { text: "상담 시간은 한 사람당 한 시간입니다." },
      { text: "상담 장소는 주민센터 1층입니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[19~20] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
    num: "20.",
    detail: "한국에서는 외국인 근로자도 일정한 조건을 충족하면 국민연금에 가입할 수 있습니다. 국민연금은 나이가 들어 소득 활동을 하기 어려워졌을 때 연금을 받을 수 있도록 마련된 제도입니다. 가입 기간과 납부한 보험료 등에 따라 나중에 받는 연금액이 달라집니다. 자세한 내용은 국민연금공단에서 확인할 수 있습니다.",
    audio: "",
    options: [
      { text: "외국인 근로자는 국민연금에 가입할 수 없습니다." },
      { text: "국민연금은 병원 진료비를 지원하는 제도입니다." },
      { text: "가입 기간과 납부한 보험료에 따라 연금액이 달라집니다." },
      { text: "국민연금은 나이가 어릴 때만 받을 수 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[21~22] 들은 것을 고르십시오.",
    num: "21.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-21.mp3",
    options: [
      { text: "도자기" },
      { text: "도서관" },
      { text: "도시락" },
      { text: "도착지" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[21~22] 들은 것을 고르십시오.",
    num: "22.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-22.mp3",
    options: [
      { text: "회의가 다음 주로 연기되었습니다." },
      { text: "회의가 오늘 오후에 시작됩니다." },
      { text: "회의 자료를 내일 제출해야 합니다." },
      { text: "회의 장소가 다른 건물로 바뀌었습니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt25-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-04.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b2-23-3.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-25-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b7-2.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-24-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-24-1.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-04.webp" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-29.mp3",
    options: [
      { text: "네, 안내 데스크에 문의해 보겠습니다." },
      { text: "네, 어제부터 사용했습니다." },
      { text: "아니요, 아직 도착하지 않았습니다." },
      { text: "오후 세 시에 문을 닫습니다." }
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
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-31.mp3",
    options: [
      { text: "네, 신청서를 작성하면 됩니다." },
      { text: "아니요, 어제 비가 왔습니다." },
      { text: "네, 약국은 길 건너편에 있습니다." },
      { text: "오전 열 시부터 오후 여섯 시까지입니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-32.mp3",
    options: [
      { text: "네, 여기에서 사진을 찍으면 됩니다." },
      { text: "아니요, 아직 결정하지 못했습니다." },
      { text: "네, 오늘은 바람이 많이 붑니다." },
      { text: "두 장을 복사해 주세요." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어지는 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-33.mp3",
    options: [
      { text: "네, 제가 바로 확인해 드리겠습니다." },
      { text: "아니요, 어제 집에서 쉬었습니다." },
      { text: "네, 점심은 이미 먹었습니다." },
      { text: "오른쪽으로 돌아가면 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-34-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-34-2.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b5-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-35-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-35-4.webp" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "37. 남자는 무엇을 하려고 합니까?",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-37.mp3",
    options: [
      { text: "운전면허를 신청하려고 합니다." },
      { text: "요리 수업을 등록하려고 합니다." },
      { text: "은행 계좌를 만들려고 합니다." },
      { text: "휴대 전화를 수리하려고 합니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "38. 여자는 왜 약속 장소에 늦습니까?",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-38.mp3",
    options: [
      { text: "버스를 놓쳤기 때문입니다." },
      { text: "길에서 공사를 하고 있기 때문입니다." },
      { text: "휴대 전화가 고장 났기 때문입니다." },
      { text: "갑자기 몸이 아프기 때문입니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "39. 두 사람은 언제 다시 만나기로 했습니까?",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-39.mp3",
    options: [
      { text: "오늘 저녁입니다." },
      { text: "내일 아침입니다." },
      { text: "금요일 오후입니다." },
      { text: "다음 주 월요일입니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "40. 여자는 무엇을 준비해야 합니까?",
    detail: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-40.mp3",
    options: [
      { text: "신분증과 증명사진" },
      { text: "운동복과 운동화" },
      { text: "책과 필기도구" },
      { text: "여권과 비행기 표" }
    ],
    correct: 0,
    points: 2.5
  }
];