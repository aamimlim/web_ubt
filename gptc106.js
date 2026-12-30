const quizMetadata = [
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-01.webp",
    audio: "",
    options: [
      { text: "남자가 바이올린 줄을 조율하고 있습니다." },
      { text: "남자가 기타를 상자에 넣고 있습니다." },
      { text: "남자가 악보를 복사하고 있습니다." },
      { text: "남자가 피아노 의자를 옮기고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-02.webp",
    audio: "",
    options: [
      { text: "여자가 안경의 렌즈를 닦고 있습니다." },
      { text: "여자가 시계를 수리하고 있습니다." },
      { text: "여자가 손목에 팔찌를 차고 있습니다." },
      { text: "여자가 목걸이를 정리하고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-03.webp",
    audio: "",
    options: [
      { text: "남자가 벽에 선반을 설치하고 있습니다." },
      { text: "남자가 금속 표면에 녹 제거제를 바르고 있습니다." },
      { text: "남자가 나무판에 못을 박고 있습니다." },
      { text: "남자가 전선을 연결하고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-04.webp",
    audio: "",
    options: [
      { text: "여자가 실을 바늘에 끼우고 있습니다." },
      { text: "여자가 종이 상자를 접고 있습니다." },
      { text: "여자가 작은 유리 구슬을 목걸이에 꿰고 있습니다." },
      { text: "여자가 단추를 옷에 달고 있습니다." }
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
      { text: "이 제품은 가벼울 <u>뿐만 아니라</u> 튼튼합니다." },
      { text: "비가 올 <u>뿐만 아니라</u> 우산을 가져왔습니다." },
      { text: "친구를 만날 <u>뿐만 아니라</u> 어제 집에 있었습니다." },
      { text: "일찍 출근할 <u>뿐만 아니라</u> 늦게 퇴근했습니다." }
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
      { text: "저는 커피를 마시는 대신에 어제 잠을 잤습니다." },
      { text: "오늘은 버스를 타는 대신에 자전거로 출근하겠습니다." },
      { text: "동생은 밥을 먹는 대신에 어제 영화를 봅니다." },
      { text: "친구는 공부하는 대신에 내일 시험을 봤습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-07.webp",
    audio: "",
    options: [
      { text: "토요일에도 통역 서비스를 이용할 수 있습니다." },
      { text: "서비스를 이용하려면 요금을 내야 합니다." },
      { text: "방문 전에 통역 가능 시간을 확인해야 합니다." },
      { text: "예약할 때 방문 날짜는 알려 주지 않아도 됩니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "8. 다음 중 '주걱'과 관계있는 것은 무엇입니까?",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "밥을 푸거나 섞을 때 사용하는 도구" },
      { text: "음식을 자를 때 사용하는 도구" },
      { text: "병의 뚜껑을 열 때 사용하는 도구" },
      { text: "냄비의 온도를 확인하는 도구" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "9. '발효'의 뜻으로 알맞은 것은 무엇입니까?",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "음식을 높은 온도에서 얼리는 것" },
      { text: "미생물의 작용으로 음식의 성질이 변하는 것" },
      { text: "음식에 들어 있는 물기를 없애는 것" },
      { text: "음식을 잘게 잘라 섞는 것" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "10. 다음 조사 결과와 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-10.webp",
    audio: "",
    options: [
      { text: "사진을 배우고 싶은 주민이 가장 많습니다." },
      { text: "서예를 배우고 싶은 주민은 무용보다 많습니다." },
      { text: "기타 활동을 선택한 주민은 10%입니다." },
      { text: "도예를 선택한 주민은 전체의 25%입니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11.",
    detail: "새로운 기계를 설치한 후에는 작동 상태를 여러 번 ________.",
    image: "",
    audio: "",
    options: [
      { text: "확인해야 합니다" },
      { text: "숨겨야 합니다" },
      { text: "나누어야 합니다" },
      { text: "빌려야 합니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12.",
    detail: "이 지역은 바람이 강하게 불기 때문에 외출할 때 모자가 ________.",
    image: "",
    audio: "",
    options: [
      { text: "필요 없습니다" },
      { text: "날아가지 않도록 조심해야 합니다" },
      { text: "젖지 않도록 물에 담가야 합니다" },
      { text: "무거워지도록 해야 합니다" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13.",
    detail: "이 상품은 색상이 화면에 나온 것과 다르므로 다른 색으로 ________.",
    image: "",
    audio: "",
    options: [
      { text: "예약하고 싶습니다" },
      { text: "교환하고 싶습니다" },
      { text: "보관하고 싶습니다" },
      { text: "폐기하고 싶습니다" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14.",
    detail: "식품을 냉동실에 넣을 때는 용기에 보관 날짜를 ________.",
    image: "",
    audio: "",
    options: [
      { text: "적어 두는 것이 좋습니다" },
      { text: "지우는 것이 좋습니다" },
      { text: "바꾸는 것이 좋습니다" },
      { text: "숨기는 것이 좋습니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15.",
    detail: "건물 안에서 연기가 나면 엘리베이터를 타지 말고 비상계단으로 ________.",
    image: "",
    audio: "",
    options: [
      { text: "올라가야 합니다" },
      { text: "대피해야 합니다" },
      { text: "기다려야 합니다" },
      { text: "돌아가야 합니다" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16.",
    detail: "회의에 참석할 수 없으면 미리 담당자에게 ________.",
    image: "",
    audio: "",
    options: [
      { text: "알려 주어야 합니다" },
      { text: "빌려 주어야 합니다" },
      { text: "데려가야 합니다" },
      { text: "돌려주어야 합니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "다음 설명에 알맞은 단어를 고르십시오.",
    num: "17.",
    detail: "물건이나 시설을 일정한 장소에 두고 안전하게 지키는 것",
    image: "",
    audio: "",
    options: [
      { text: "보관" },
      { text: "수리" },
      { text: "운송" },
      { text: "교환" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "다음 글을 읽고 중심 생각을 고르십시오.",
    num: "18.",
    detail: "요즘 일부 회사에서는 직원들이 업무에 필요한 외국어를 배울 수 있도록 온라인 강의를 지원하고 있습니다. 직원들은 출퇴근 시간이나 쉬는 시간에 원하는 강의를 들을 수 있습니다. 회사는 직원들의 외국어 능력이 향상되면 해외 고객과 소통하는 데에도 도움이 될 것으로 기대하고 있습니다.",
    image: "",
    audio: "",
    options: [
      { text: "직원들은 회사에서 외국어를 사용하면 안 됩니다." },
      { text: "온라인 강의는 정해진 시간에만 들을 수 있습니다." },
      { text: "회사의 외국어 교육 지원은 직원과 회사에 도움이 됩니다." },
      { text: "해외 고객과 일하려면 반드시 외국에서 공부해야 합니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "다음 안내문을 읽고 물음에 답하십시오.",
    num: "19. 이 행사의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-19.webp",
    audio: "",
    options: [
      { text: "참가자는 만 15세 이상이어야 합니다." },
      { text: "행사 참가비는 5,000원입니다." },
      { text: "현장에서 신청할 수 있습니다." },
      { text: "참가자는 무대 장비를 자유롭게 만질 수 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "다음 글을 읽고 내용과 같은 것을 고르십시오.",
    num: "20.",
    detail: "최근 전화나 문자 메시지를 이용한 금융 사기가 늘어나고 있습니다. 모르는 사람이 개인정보나 계좌 비밀번호를 요구하면 알려 주지 않아야 합니다. 또한 출처가 분명하지 않은 인터넷 주소는 누르지 않는 것이 안전합니다. 의심스러운 연락을 받으면 해당 기관의 공식 전화번호로 직접 확인하는 것이 좋습니다.",
    image: "",
    audio: "",
    options: [
      { text: "모르는 사람이 물어보면 계좌 비밀번호를 알려 줘야 합니다." },
      { text: "문자 메시지에 있는 주소는 모두 안전합니다." },
      { text: "의심스러운 연락은 공식 기관에 직접 확인하는 것이 좋습니다." },
      { text: "금융 사기는 전화로만 발생합니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "21. 다음 단어를 듣고 알맞은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-21.mp3",
    options: [
      { text: "침수" },
      { text: "침구" },
      { text: "침대" },
      { text: "침착" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "22. 다음 문장을 듣고 알맞은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-22.mp3",
    options: [
      { text: "제품을 햇빛이 잘 드는 곳에 보관하세요." },
      { text: "제품을 물에 담가 놓으세요." },
      { text: "제품을 서늘하고 건조한 곳에 보관하세요." },
      { text: "제품을 사용한 후 냉동실에 넣으세요." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-24-2.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-24-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b5-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-24-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-25-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-02.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-35-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-26-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-23-2.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-25-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-27-3.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-28-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-29.mp3",
    options: [
      { text: "네, 안내 데스크에서 빌릴 수 있습니다." },
      { text: "아니요, 아직 점심을 먹지 않았습니다." },
      { text: "네, 어제 새로 구입했습니다." },
      { text: "아니요, 오늘은 문을 닫습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-30.mp3",
    options: [
      { text: "네, 다음 주에 여행을 갑니다." },
      { text: "아니요, 종이류로 분리해서 버려야 합니다." },
      { text: "네, 어제부터 사용하고 있습니다." },
      { text: "아니요, 아직 예약하지 않았습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-31.mp3",
    options: [
      { text: "아니요, 어제 집에서 쉬었습니다." },
      { text: "네, 그 식당은 아주 유명합니다." },
      { text: "좋아요. 저도 함께 가고 싶어요." },
      { text: "네, 다음 달에 신청하겠습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-32.mp3",
    options: [
      { text: "네, 한 시간 정도 보관할 수 있습니다." },
      { text: "아니요, 아직 도착하지 않았습니다." },
      { text: "네, 그곳은 아주 넓습니다." },
      { text: "아니요, 오늘은 시간이 없습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어질 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-33.mp3",
    options: [
      { text: "그럼 제가 먼저 자리를 맡아 놓겠습니다." },
      { text: "아니요, 어제 이미 세탁했습니다." },
      { text: "네, 그 물건은 창고에 보관합니다." },
      { text: "그 가게는 매주 월요일에 쉽니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-34-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-36-1.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-36-4.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-35-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c04-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-36-5.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-35-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "37. 여자는 무엇에 대해 이야기하고 있습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-37.mp3",
    options: [
      { text: "강아지 이름 정하기" },
      { text: "새로운 운동복 구입하기" },
      { text: "여행 가방 준비하기" },
      { text: "식당에서 일할 사람 구하기" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "38. 남자는 왜 늦게 도착했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-38.mp3",
    options: [
      { text: "약속 장소를 찾지 못해서" },
      { text: "엘리베이터가 갑자기 멈춰서" },
      { text: "휴대전화를 잃어버려서" },
      { text: "버스를 잘못 타서" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "39. 남자는 무엇을 부탁했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-39.mp3",
    options: [
      { text: "사진을 인쇄해 달라고 했습니다." },
      { text: "식당을 예약해 달라고 했습니다." },
      { text: "자료를 이메일로 보내 달라고 했습니다." },
      { text: "택시를 불러 달라고 했습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "40. 여자는 어디에서 일하고 있습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c06-40.mp3",
    options: [
      { text: "동물 병원" },
      { text: "호텔 안내 데스크" },
      { text: "박물관 안내실" },
      { text: "식품 공장" }
    ],
    correct: 2,
    points: 2.5
  }
];