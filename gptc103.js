const quizMetadata = [
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-01.webp",
    audio: "",
    options: [
      { text: "남자가 어망에 난 구멍을 확인하고 있습니다." },
      { text: "남자가 낚싯줄을 감고 있습니다." },
      { text: "남자가 물고기를 그물에서 꺼내고 있습니다." },
      { text: "남자가 배에 연료를 넣고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-02.webp",
    audio: "",
    options: [
      { text: "여자가 신발 끈을 묶고 있습니다." },
      { text: "여자가 신발 밑창을 붙이고 있습니다." },
      { text: "여자가 구두를 닦고 있습니다." },
      { text: "여자가 신발을 상자에 넣고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-03.webp",
    audio: "",
    options: [
      { text: "남자가 전선을 벽에 고정하고 있습니다." },
      { text: "남자가 전구를 교체하고 있습니다." },
      { text: "남자가 전기 스위치를 누르고 있습니다." },
      { text: "남자가 전선의 길이를 재고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-04.webp",
    audio: "",
    options: [
      { text: "여자가 콩을 물에 씻고 있습니다." },
      { text: "여자가 콩을 종류별로 나누고 있습니다." },
      { text: "여자가 콩을 냄비에 넣고 있습니다." },
      { text: "여자가 콩을 갈아서 가루로 만들고 있습니다." }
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
      { text: "안전모를 <u>착용해야</u> 작업을 시작할 수 있습니다." },
      { text: "안전모를 <u>착용하니까</u> 작업을 시작해야 합니다." },
      { text: "안전모를 <u>착용하기</u> 작업을 시작할 수 있습니다." },
      { text: "안전모를 <u>착용해서는</u> 작업을 시작할 수 있습니다." }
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
      { text: "저는 청소를 <u>하는 동안</u> 음악을 듣습니다." },
      { text: "저는 청소를 <u>한 동안에</u> 음악을 듣습니다." },
      { text: "저는 청소를 <u>하기 동안</u> 음악을 듣습니다." },
      { text: "저는 청소를 <u>해서 동안</u> 음악을 듣습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-07.webp",
    audio: "",
    options: [
      { text: "자전거 수리실은 월요일에도 운영합니다." },
      { text: "기본 점검을 받을 때 요금을 내야 합니다." },
      { text: "부품을 교체하면 부품값을 따로 내야 합니다." },
      { text: "수리가 끝나기 전에 자전거를 찾아가야 합니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "8. 온도계와 관련 있는 것은 무엇입니까?",
    detail: "온도계",
    image: "",
    audio: "",
    options: [
      { text: "물체의 길이를 확인합니다." },
      { text: "주변이나 물체의 온도를 측정합니다." },
      { text: "물건의 무게를 잽니다." },
      { text: "공기의 습도를 조절합니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "9. 배수구에 대한 설명으로 알맞은 것은 무엇입니까?",
    detail: "배수구",
    image: "",
    audio: "",
    options: [
      { text: "물이 밖으로 빠져나가도록 만든 곳입니다." },
      { text: "전기를 공급하기 위해 만든 장치입니다." },
      { text: "물건을 안전하게 보관하는 장소입니다." },
      { text: "공기를 따뜻하게 데우는 기계입니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "10. 위 그래프의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-10.webp",
    audio: "",
    options: [
      { text: "기차를 이용하는 주민이 가장 많습니다." },
      { text: "택시 이용 비율은 지하철보다 높습니다." },
      { text: "버스 이용 비율은 전체의 40%입니다." },
      { text: "기타 교통수단 이용 비율은 10%입니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11. ",
    detail: "작업장 바닥에 기름이 떨어져 있으니 미끄러지지 않도록 빨리 ______.",
    image: "",
    audio: "",
    options: [
      { text: "닦아야 합니다" },
      { text: "쌓아야 합니다" },
      { text: "붙여야 합니다" },
      { text: "접어야 합니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12. ",
    detail: "이 식품은 냉장 보관해야 하므로 냉장고에 ______.",
    image: "",
    audio: "",
    options: [
      { text: "걸어 두십시오" },
      { text: "넣어 두십시오" },
      { text: "꺼내 놓으십시오" },
      { text: "말려 두십시오" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13. ",
    detail: "이 기계에 문제가 생기면 즉시 관리자에게 ______.",
    image: "",
    audio: "",
    options: [
      { text: "신청하십시오" },
      { text: "신고하십시오" },
      { text: "초대하십시오" },
      { text: "계산하십시오" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14. ",
    detail: "실험실에서는 안전을 위해 보호 장갑을 반드시 ______.",
    image: "",
    audio: "",
    options: [
      { text: "벗어야 합니다" },
      { text: "빌려야 합니다" },
      { text: "착용해야 합니다" },
      { text: "세탁해야 합니다" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15. ",
    detail: "물건을 다른 곳으로 옮기기 전에 운반할 경로를 미리 ______.",
    image: "",
    audio: "",
    options: [
      { text: "정해야 합니다" },
      { text: "지워야 합니다" },
      { text: "나누어야 합니다" },
      { text: "빌려야 합니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16. ",
    detail: "사용한 페인트 통은 일반 쓰레기와 섞지 말고 따로 ______.",
    image: "",
    audio: "",
    options: [
      { text: "보관해야 합니다" },
      { text: "분리해야 합니다" },
      { text: "운전해야 합니다" },
      { text: "포장해야 합니다" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "17. 다음 설명에 알맞은 단어는 무엇입니까?",
    detail: "건물이나 물건에서 열이 밖으로 빠져나가는 것을 막기 위해 사용하는 재료입니다.",
    image: "",
    audio: "",
    options: [
      { text: "단열재" },
      { text: "접착제" },
      { text: "세척제" },
      { text: "윤활유" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "18. 다음 글의 중심 생각은 무엇입니까?\n\n요즘에는 오래된 옷을 수선해서 다시 입는 사람들이 늘고 있습니다. 단추를 바꾸거나 길이를 줄이면 새 옷처럼 사용할 수 있습니다. 옷을 쉽게 버리지 않고 고쳐 입으면 생활비를 아낄 수 있고 쓰레기도 줄일 수 있습니다.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "새 옷을 고르는 방법" },
      { text: "옷을 수선해서 다시 사용하는 장점" },
      { text: "옷을 만드는 공장의 작업 과정" },
      { text: "계절에 맞는 옷을 보관하는 방법" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[19~20] 다음을 읽고 물음에 답하십시오.",
    num: "19. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-19.webp",
    audio: "",
    options: [
      { text: "행사는 오후 1시에 시작합니다." },
      { text: "참가하려면 참가비를 내야 합니다." },
      { text: "참가자는 화분을 준비해야 합니다." },
      { text: "온라인으로만 신청할 수 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[19~20] 다음을 읽고 물음에 답하십시오.",
    num: "20. 다음 글의 내용과 같은 것은 무엇입니까?\n\n건물의 단열 상태가 좋으면 여름에는 바깥의 더운 공기가 들어오는 것을 줄이고 겨울에는 실내의 따뜻한 공기가 빠져나가는 것을 막을 수 있습니다. 그래서 냉난방에 사용하는 에너지를 절약할 수 있습니다. 창문과 문틈을 잘 막는 것도 단열 효과를 높이는 방법입니다.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "단열은 겨울에만 필요합니다." },
      { text: "문틈을 막으면 단열 효과를 높일 수 있습니다." },
      { text: "단열 상태가 좋으면 에너지를 더 많이 사용합니다." },
      { text: "단열은 실내 공기를 밖으로 내보내는 일입니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "다음을 듣고 알맞은 단어를 고르십시오.",
    num: "21.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-21.mp3",
    options: [
      { text: "환풍기" },
      { text: "환승역" },
      { text: "환전소" },
      { text: "환자복" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "다음을 듣고 알맞은 문장을 고르십시오.",
    num: "22.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-22.mp3",
    options: [
      { text: "비상구 앞에는 물건을 놓지 마십시오." },
      { text: "비상구 앞에 상자를 쌓아 두십시오." },
      { text: "비상구 문을 잠가 놓으십시오." },
      { text: "비상구 앞에서 작업을 계속하십시오." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt24-35-3.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-25-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-24-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-25-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b13-04.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-34-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-26-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-28-4.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-04.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-35-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-28-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-29.mp3",
    options: [
      { text: "네, 창문을 모두 닫았습니다." },
      { text: "아니요, 아직 확인하지 못했습니다." },
      { text: "저는 버스로 출근합니다." },
      { text: "오른쪽 선반에 놓여 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-30.mp3",
    options: [
      { text: "네, 이 상자를 먼저 옮기겠습니다." },
      { text: "아니요, 아직 점심을 먹지 않았습니다." },
      { text: "내일 오전에 비가 온다고 합니다." },
      { text: "저쪽 건물은 새로 지은 것입니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-31.mp3",
    options: [
      { text: "네, 여기에서 왼쪽으로 돌면 됩니다." },
      { text: "아니요, 아직 주문하지 않았습니다." },
      { text: "저는 어제 그 책을 읽었습니다." },
      { text: "네, 오늘은 사람이 많습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-32.mp3",
    options: [
      { text: "네, 제가 담당자에게 전화하겠습니다." },
      { text: "아니요, 아직 세탁하지 않았습니다." },
      { text: "그 제품은 색깔이 예쁩니다." },
      { text: "지난주에 고향에 다녀왔습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "다음을 듣고 이어질 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-33.mp3",
    options: [
      { text: "네, 제가 잠깐 들어 드리겠습니다." },
      { text: "아니요, 오늘은 문을 닫습니다." },
      { text: "그 식당은 지하철역 근처에 있습니다." },
      { text: "저는 지난달에 이사를 했습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-34-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b5-23-2.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-35-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-26-3.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b24-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-28-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c01-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-36-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "37. 남자는 무엇을 하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-37.mp3",
    options: [
      { text: "회의 자료를 인쇄하려고 합니다." },
      { text: "창고의 물건을 정리하려고 합니다." },
      { text: "직원들의 근무 시간을 바꾸려고 합니다." },
      { text: "기계의 전원을 끄려고 합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "38. 여자가 늦은 이유는 무엇입니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-38.mp3",
    options: [
      { text: "버스 정류장을 지나쳐서" },
      { text: "휴대전화를 수리하느라고" },
      { text: "길에서 친구를 만나서" },
      { text: "지하철 운행이 늦어져서" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "39. 두 사람은 언제 다시 연락하기로 했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-39.mp3",
    options: [
      { text: "오늘 저녁" },
      { text: "내일 점심시간" },
      { text: "이번 주 일요일" },
      { text: "다음 달 초" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "40. 남자는 왜 약속에 갈 수 없습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c03-40.mp3",
    options: [
      { text: "집에 손님이 오기로 해서" },
      { text: "아이를 학교에 데려가야 해서" },
      { text: "갑자기 회사에서 야간 근무를 하게 돼서" },
      { text: "자동차를 수리해야 해서" }
    ],
    correct: 2,
    points: 2.5
  }
];