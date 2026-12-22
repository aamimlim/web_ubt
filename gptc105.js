const quizMetadata = [
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-01.webp",
    audio: "",
    options: [
      { text: "남자가 낚싯줄을 감고 있습니다." },
      { text: "남자가 물고기를 손질하고 있습니다." },
      { text: "남자가 그물을 물에 던지고 있습니다." },
      { text: "남자가 배의 방향을 바꾸고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-02.webp",
    audio: "",
    options: [
      { text: "여자가 병에 물을 채우고 있습니다." },
      { text: "여자가 병에 뚜껑을 닫고 있습니다." },
      { text: "여자가 병에 붙은 스티커를 떼고 있습니다." },
      { text: "여자가 병을 상자에 담고 있습니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-03.webp",
    audio: "",
    options: [
      { text: "남자가 자전거에 짐을 싣고 있습니다." },
      { text: "남자가 자전거 페달을 분리하고 있습니다." },
      { text: "남자가 자전거를 세워 놓고 있습니다." },
      { text: "남자가 자전거 바구니를 닦고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 알맞은 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-04.webp",
    audio: "",
    options: [
      { text: "여자가 종이를 반으로 접고 있습니다." },
      { text: "여자가 그림을 액자에 넣고 있습니다." },
      { text: "여자가 종이를 가위로 자르고 있습니다." },
      { text: "여자가 종이에 도형을 그리고 있습니다." }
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
      { text: "비가 많이 오니까 우산을 <u>가지고 가세요</u>." },
      { text: "비가 많이 오니까 우산을 <u>가지고 갔으면</u>." },
      { text: "비가 많이 오니까 우산을 <u>가지고 가는 중에</u>." },
      { text: "비가 많이 오니까 우산을 <u>가지고 가기 때문에</u>." }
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
      { text: "한국에 온 <u>후부터</u> 한국어를 배우기 시작했습니다." },
      { text: "한국에 오기 <u>후부터</u> 한국어를 배우기 시작했습니다." },
      { text: "한국에 오는 <u>후부터</u> 한국어를 배우기 시작했습니다." },
      { text: "한국에 오면서 <u>후부터</u> 한국어를 배우기 시작했습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-07.webp",
    audio: "",
    options: [
      { text: "녹음실은 매주 토요일에 문을 닫습니다." },
      { text: "이용료는 한 시간에 2,000원입니다." },
      { text: "예약 시간 10분 전에 도착해야 합니다." },
      { text: "녹음실 안에서 음식을 먹을 수 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "8. 다음 중 '육교'와 관계있는 것은 무엇입니까?",
    detail: "육교",
    image: "",
    audio: "",
    options: [
      { text: "자동차가 주차하는 곳" },
      { text: "사람이 도로 위를 건너갈 수 있도록 만든 다리" },
      { text: "기차가 정차하는 장소" },
      { text: "버스가 사람을 태우는 곳" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "9. '채광'은 무슨 뜻입니까?",
    detail: "창문이나 천장 등을 통해 햇빛이 실내로 들어오게 하는 것",
    image: "",
    audio: "",
    options: [
      { text: "실내의 공기를 밖으로 내보내는 것" },
      { text: "건물 안의 온도를 낮추는 것" },
      { text: "벽이나 바닥을 단단하게 만드는 것" },
      { text: "햇빛이 실내로 들어오게 하는 것" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "10. 이 그래프의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-10.webp",
    audio: "",
    options: [
      { text: "꽃을 구경하기 위해 방문하는 사람이 가장 많습니다." },
      { text: "산책을 위해 방문하는 사람은 30%입니다." },
      { text: "사진 촬영은 가족 나들이보다 많습니다." },
      { text: "학습 및 관찰을 위해 방문하는 사람은 15%입니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11. ",
    detail: "이 기계는 작동하기 전에 전원 케이블을 제대로 ________.",
    image: "",
    audio: "",
    options: [
      { text: "접어야 합니다" },
      { text: "연결해야 합니다" },
      { text: "씻어야 합니다" },
      { text: "나누어야 합니다" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12. ",
    detail: "이 건물은 계단이 좁으므로 한 줄로 ________.",
    image: "",
    audio: "",
    options: [
      { text: "기다리십시오" },
      { text: "포장하십시오" },
      { text: "이동하십시오" },
      { text: "계산하십시오" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13. ",
    detail: "제품을 구입한 날짜를 알 수 있도록 영수증을 잘 ________.",
    image: "",
    audio: "",
    options: [
      { text: "보관하십시오" },
      { text: "운전하십시오" },
      { text: "수리하십시오" },
      { text: "연주하십시오" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14. ",
    detail: "이 지역은 밤에 기온이 많이 내려가므로 옷을 따뜻하게 ________.",
    image: "",
    audio: "",
    options: [
      { text: "정리하십시오" },
      { text: "교환하십시오" },
      { text: "신청하십시오" },
      { text: "입으십시오" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15. ",
    detail: "작업을 시작하기 전에 필요한 재료가 모두 있는지 ________.",
    image: "",
    audio: "",
    options: [
      { text: "확인하십시오" },
      { text: "구경하십시오" },
      { text: "운반하십시오" },
      { text: "초대하십시오" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "다음 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16. ",
    detail: "이 길은 공사 중이므로 다른 길을 ________.",
    image: "",
    audio: "",
    options: [
      { text: "반납해야 합니다" },
      { text: "이용해야 합니다" },
      { text: "수리해야 합니다" },
      { text: "예약해야 합니다" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[17-18] 다음 질문에 답하십시오.",
    num: "17. 다음 설명에 알맞은 단어를 고르십시오.",
    detail: "바닥이나 벽이 기울어져 있는지 확인할 때 사용하는 도구입니다. 작은 기포가 표시된 관 안에서 가운데에 있는지 보고 수평인지 판단합니다.",
    image: "",
    audio: "",
    options: [
      { text: "망치" },
      { text: "줄자" },
      { text: "수평계" },
      { text: "드라이버" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[17-18] 다음 질문에 답하십시오.",
    num: "18. 다음 글의 중심 생각으로 알맞은 것을 고르십시오.",
    detail: "규칙적으로 잠을 자는 것은 건강뿐 아니라 일의 효율에도 도움이 됩니다. 매일 비슷한 시간에 자고 일어나면 몸이 생활 리듬에 익숙해집니다. 잠을 충분히 자면 낮에 집중하기도 쉬워집니다. 따라서 바쁜 날에도 잠자는 시간을 일정하게 유지하는 것이 좋습니다.",
    image: "",
    audio: "",
    options: [
      { text: "잠자는 시간을 줄이면 일을 더 많이 할 수 있습니다." },
      { text: "매일 일정한 시간에 자는 습관이 중요합니다." },
      { text: "낮에는 가능한 한 오래 자야 합니다." },
      { text: "일을 잘하려면 밤늦게까지 깨어 있어야 합니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[19~20] 다음을 읽고 물음에 답하십시오.",
    num: "19. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-19.webp",
    audio: "",
    options: [
      { text: "행사는 오후 4시에 끝납니다." },
      { text: "참가하려면 참가비를 내야 합니다." },
      { text: "비가 와도 행사는 예정대로 진행됩니다." },
      { text: "행사에 참가할 때 신분증을 가져가야 합니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[19~20] 다음을 읽고 물음에 답하십시오.",
    num: "20. 이 글의 내용과 같은 것은 무엇입니까?",
    detail: "최근에는 여러 지역에서 빗물을 모아 사용하는 시설을 설치하고 있습니다. 지붕에 내린 빗물을 저장 탱크에 모아 두었다가 정원에 물을 주거나 바닥을 청소할 때 이용하는 것입니다. 이렇게 하면 수돗물 사용량을 줄일 수 있습니다. 다만 모은 빗물은 마시는 물로 사용하지 않고, 정해진 용도에 맞게 이용해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "모은 빗물은 반드시 끓여서 마셔야 합니다." },
      { text: "빗물은 정원에 물을 주는 데 사용할 수 있습니다." },
      { text: "빗물을 모으는 시설은 수돗물 사용량을 늘립니다." },
      { text: "저장한 빗물은 모든 용도로 자유롭게 사용할 수 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "21. 다음 단어를 듣고 알맞은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-21.mp3",
    options: [
      { text: "제습기" },
      { text: "재봉틀" },
      { text: "전기밥솥" },
      { text: "정수기" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
    num: "22. 다음 문장을 듣고 알맞은 것을 고르십시오.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-22.mp3",
    options: [
      { text: "문이 완전히 열린 후에 타세요." },
      { text: "문을 열어 둔 채로 나가세요." },
      { text: "문 앞에 물건을 놓지 마세요." },
      { text: "문을 닫은 다음 손잡이를 확인하세요." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-26-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-35-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-24-1.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-23-1.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-25-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-25-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-35-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-26-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-28-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-26-3.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b6-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-28-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-23-2.webp" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-29.mp3",
    options: [
      { text: "네, 서랍 안에 넣어 두었습니다." },
      { text: "아니요, 아직 출발하지 않았습니다." },
      { text: "네, 어제보다 많이 따뜻합니다." },
      { text: "아니요, 다음 달에 시작합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-30.mp3",
    options: [
      { text: "네, 왼쪽에 있는 건물입니다." },
      { text: "아니요, 아직 사용해 보지 않았습니다." },
      { text: "네, 오후에는 비가 그칠 겁니다." },
      { text: "아니요, 어제 이미 다녀왔습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-31.mp3",
    options: [
      { text: "네, 어제부터 문을 열었습니다." },
      { text: "아니요, 아직 주문하지 않았습니다." },
      { text: "네, 한 장 더 준비해 주세요." },
      { text: "아니요, 버스가 곧 도착합니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-32.mp3",
    options: [
      { text: "네, 지난주에 이사했습니다." },
      { text: "아니요, 아직 확인하지 못했습니다." },
      { text: "네, 조금 전에 끝났습니다." },
      { text: "네, 지금 바로 연락하겠습니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[33] 다음을 듣고 이어질 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-33.mp3",
    options: [
      { text: "그럼 제가 먼저 안내해 드릴게요." },
      { text: "네, 어제 새로 구입했습니다." },
      { text: "아니요, 아직 점심을 먹지 않았어요." },
      { text: "그럼 다음 주에 다시 신청하세요." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-34-2.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-35-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-36-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-27-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-04.webp" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "37. 여자는 무엇을 문의하고 있습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-37.mp3",
    options: [
      { text: "휴대전화 요금제 변경" },
      { text: "인터넷 설치 날짜" },
      { text: "가전제품 수리 비용" },
      { text: "택배 배송 상태" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "38. 남자는 왜 약속 시간에 늦습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-38.mp3",
    options: [
      { text: "지갑을 집에 두고 와서" },
      { text: "식당을 찾지 못해서" },
      { text: "갑자기 비가 많이 와서" },
      { text: "휴대전화 배터리가 없어서" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "39. 여자는 언제 다시 전화하겠습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-39.mp3",
    options: [
      { text: "오늘 오후 2시" },
      { text: "내일 오전 9시" },
      { text: "이번 주 금요일" },
      { text: "다음 주 월요일" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "40. 남자는 오늘 무엇을 해야 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c05-40.mp3",
    options: [
      { text: "고객에게 안내문을 보내야 합니다." },
      { text: "새로운 직원 교육을 해야 합니다." },
      { text: "창고에 있는 물건을 정리해야 합니다." },
      { text: "야간 근무를 해야 합니다." }
    ],
    correct: 3,
    points: 2.5
  }
];