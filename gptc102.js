const quizMetadata = [

  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-01.webp",
    audio: "",
    options: [
      { text: "여자가 여러 가지 천 조각을 색깔별로 나누고 있습니다." },
      { text: "여자가 옷에 단추를 달고 있습니다." },
      { text: "여자가 천을 가위로 자르고 있습니다." },
      { text: "여자가 옷을 다리미로 다리고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-02.webp",
    audio: "",
    options: [
      { text: "남자가 나무판에 못을 박고 있습니다." },
      { text: "남자가 나무 표면을 사포로 문지르고 있습니다." },
      { text: "남자가 나무판에 페인트를 칠하고 있습니다." },
      { text: "남자가 나무판의 길이를 재고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-03.webp",
    audio: "",
    options: [
      { text: "남자가 유리창에 광고지를 붙이고 있습니다." },
      { text: "남자가 창문 손잡이를 교체하고 있습니다." },
      { text: "남자가 창문에 방충망을 설치하고 있습니다." },
      { text: "남자가 유리창의 먼지를 닦고 있습니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-04.webp",
    audio: "",
    options: [
      { text: "여자가 접시를 크기별로 정리하고 있습니다." },
      { text: "여자가 그릇에 음식을 담고 있습니다." },
      { text: "여자가 깨진 컵을 버리고 있습니다." },
      { text: "여자가 유리병에 물을 따르고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "다음 중 밑줄 친 부분이 맞는 것은 무엇입니까?",
    num: "5.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "시간이 없어서 택시를 <u>타기로</u> 했습니다." },
      { text: "시간이 없어서 택시를 <u>타도록</u> 했습니다." },
      { text: "시간이 없어서 택시를 <u>타다가</u> 했습니다." },
      { text: "시간이 없어서 택시를 <u>타면서</u> 했습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "다음 중 밑줄 친 부분이 맞는 것은 무엇입니까?",
    num: "6.",
    detail: "",
    image: "",
    audio: "",
    options: [
      { text: "서류를 <u>제출한 후에</u> 담당자에게 확인을 받았습니다." },
      { text: "서류를 <u>제출하는 후에</u> 담당자에게 확인을 받았습니다." },
      { text: "서류를 <u>제출하기 후에</u> 담당자에게 확인을 받았습니다." },
      { text: "서류를 <u>제출해서 후에</u> 담당자에게 확인을 받았습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-07.webp",
    audio: "",
    options: [
      { text: "배송센터는 일요일에도 운영합니다." },
      { text: "배송 신청은 시장 안 접수대에서 할 수 있습니다." },
      { text: "모든 물품의 배송 요금은 무료입니다." },
      { text: "접수한 후에도 배송 주소를 바꿀 수 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "8. 확대경과 관련 있는 것은 무엇입니까?",
    detail: "확대경",
    image: "",
    audio: "",
    options: [
      { text: "작은 글씨나 물체를 크게 보이게 합니다." },
      { text: "물체의 무게를 정확하게 측정합니다." },
      { text: "금속 표면의 온도를 확인합니다." },
      { text: "전기의 흐름을 차단합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "9. 검침에 대한 설명으로 알맞은 것은 무엇입니까?",
    detail: "검침",
    image: "",
    audio: "",
    options: [
      { text: "기계나 제품을 분해하여 고치는 일입니다." },
      { text: "전기나 수도 등의 사용량을 확인하는 일입니다." },
      { text: "물건의 크기와 모양을 바꾸는 일입니다." },
      { text: "사용하지 않는 물건을 다른 사람에게 파는 일입니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음을 읽고 물음에 답하십시오.",
    num: "10. 위 그래프의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-10.webp",
    audio: "",
    options: [
      { text: "10대 관람객이 가장 많습니다." },
      { text: "20대와 40대 관람객의 비율은 같습니다." },
      { text: "30대 관람객이 전체의 30%입니다." },
      { text: "50대 이상 관람객이 20%입니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11. ",
    detail: "제품을 보내기 전에 포장이 제대로 되었는지 다시 ______.",
    image: "",
    audio: "",
    options: [
      { text: "확인하십시오" },
      { text: "초대하십시오" },
      { text: "구경하십시오" },
      { text: "출발하십시오" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12. ",
    detail: "이 기계는 사용 방법이 복잡하므로 설명서를 ______ 작동해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "무시하고" },
      { text: "읽어 보고" },
      { text: "숨기고" },
      { text: "버리고" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13. ",
    detail: "회의 장소가 바뀌었으니 모든 직원에게 ______ 주십시오.",
    image: "",
    audio: "",
    options: [
      { text: "연락해" },
      { text: "포장해" },
      { text: "계산해" },
      { text: "운반해" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14. ",
    detail: "도서관에서는 다른 사람에게 방해가 되지 않도록 ______ 이야기해야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "급하게" },
      { text: "크게" },
      { text: "조용하게" },
      { text: "자유롭게" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15. ",
    detail: "계약서에 서명하기 전에 내용을 자세히 ______.",
    image: "",
    audio: "",
    options: [
      { text: "살펴봐야 합니다" },
      { text: "놓아야 합니다" },
      { text: "씻어야 합니다" },
      { text: "나누어야 합니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16. ",
    detail: "작업이 끝난 뒤에는 사용한 장비를 지정된 장소에 ______.",
    image: "",
    audio: "",
    options: [
      { text: "숨겨야 합니다" },
      { text: "반납해야 합니다" },
      { text: "빌려야 합니다" },
      { text: "판매해야 합니다" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "17. 다음 설명에 알맞은 단어를 고르십시오.",
    detail: "물건을 계약한 뒤 약속한 내용을 지키지 않았을 때 내는 돈입니다",
    image: "",
    audio: "",
    options: [
      { text: "장학금" },
      { text: "위약금" },
      { text: "상여금" },
      { text: "보조금" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[17~18] 다음 질문에 답하십시오.",
    num: "18. 다음 글의 중심 생각은 무엇입니까?",
    detail: "지역 주민들이 함께 사용하는 공구 대여소가 생겼습니다. 주민들은 드릴이나 사다리처럼 자주 사용하지 않는 공구를 필요한 기간 동안 빌릴 수 있습니다. 물건을 직접 사지 않아도 되기 때문에 비용을 줄일 수 있고, 이웃끼리 물건을 나누어 사용하는 좋은 기회가 됩니다.",
    image: "",
    audio: "",
    options: [
      { text: "공구를 새로 구입하는 방법" },
      { text: "공구를 안전하게 만드는 과정" },
      { text: "공구 대여소를 이용하는 장점" },
      { text: "공구를 수리하는 기술" }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[19~20] 다음을 읽고 물음에 답하십시오.",
    num: "19. 이 안내문의 내용과 같은 것은 무엇입니까?",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-19.webp",
    audio: "",
    options: [
      { text: "참가비를 내야 신청할 수 있습니다." },
      { text: "현장에서만 신청할 수 있습니다." },
      { text: "참가자는 휴대전화를 준비해야 합니다." },
      { text: "모집 인원은 100명입니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[19~20] 다음을 읽고 물음에 답하십시오.",
    num: "20. 다음 글의 내용과 같은 것은 무엇입니까?",
    detail: " 음식물 쓰레기는 처리 과정에서 많은 비용이 들고 환경에도 영향을 줍니다. 일부 지역에서는 음식물 쓰레기를 모아 발효시킨 뒤 바이오가스를 생산하고 있습니다. 이렇게 만든 가스는 시설의 에너지로 사용할 수 있습니다. 음식물 쓰레기를 줄이려면 필요한 만큼만 음식을 준비하고 남기지 않는 습관이 중요합니다",
    image: "",
    audio: "",
    options: [
      { text: "음식물 쓰레기는 모두 땅에 묻어야 합니다." },
      { text: "음식물 쓰레기로 에너지를 만들 수 있습니다." },
      { text: "바이오가스는 음식물과 관계가 없습니다." },
      { text: "음식은 많이 준비할수록 좋습니다." }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "다음을 듣고 알맞은 단어를 고르십시오.",
    num: "21.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-21.mp3",
    options: [
      { text: "수선" },
      { text: "수산" },
      { text: "수단" },
      { text: "수준" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "다음을 듣고 알맞은 문장을 고르십시오.",
    num: "22.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-22.mp3",
    options: [
      { text: "사용한 용지는 앞면과 뒷면을 모두 활용하십시오." },
      { text: "사용한 용지는 물에 넣어 주십시오." },
      { text: "사용한 용지는 책상 위에 쌓아 두십시오." },
      { text: "사용한 용지는 바닥에 버리십시오." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-24-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-25-1.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-24-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-01.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-28-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-25-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-26-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-02.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b13-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-25-4.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-28-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-25-4.webp" }
    ],
    correct: 1,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-29.mp3",
    options: [
      { text: "네, 오늘은 날씨가 맑습니다." },
      { text: "아니요, 아직 수리하지 않았습니다." },
      { text: "저쪽 출입문으로 들어가시면 됩니다." },
      { text: "네, 어제보다 조금 더 큽니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-30.mp3",
    options: [
      { text: "네, 안내문을 벽에 붙였습니다." },
      { text: "아니요, 아직 신청하지 못했습니다." },
      { text: "오른쪽에 있는 것이 제 가방입니다." },
      { text: "네, 다음 주에는 시간이 많습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-31.mp3",
    options: [
      { text: "네, 이 자료를 복사해 드리겠습니다." },
      { text: "아니요, 아직 도착하지 않았습니다." },
      { text: "저는 어제 그곳에 다녀왔습니다." },
      { text: "네, 이 의자는 아주 편합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-32.mp3",
    options: [
      { text: "네, 지금 바로 전원을 끄겠습니다." },
      { text: "아니요, 아직 점심을 먹지 않았습니다." },
      { text: "그 가게는 역 앞에 있습니다." },
      { text: "네, 어제 새 신발을 샀습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "다음을 듣고 이어질 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-33.mp3",
    options: [
      { text: "네, 제가 잠시 문을 잡아 드리겠습니다." },
      { text: "아니요, 오늘은 비가 오지 않습니다." },
      { text: "네, 어제 저녁에 출발했습니다." },
      { text: "그 물건은 크기가 조금 작습니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b23-04.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-34-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-25-4.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-36-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b25-34-3.webp" }
    ],
    correct: 2,
    points: 2.5
  },
 
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "37. 여자는 무엇을 확인하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-37.mp3",
    options: [
      { text: "회의 참석자 수" },
      { text: "상품의 색깔" },
      { text: "택배 도착 시간" },
      { text: "창고의 온도" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "38. 남자가 늦은 이유는 무엇입니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-38.mp3",
    options: [
      { text: "휴대전화를 집에 두고 와서" },
      { text: "길에서 지갑을 주워서" },
      { text: "버스가 다른 길로 운행해서" },
      { text: "약속 장소를 잘못 찾아서" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "39. 두 사람은 언제 만나기로 했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-39.mp3",
    options: [
      { text: "이번 주 금요일 오전" },
      { text: "다음 주 월요일 오후" },
      { text: "다음 주 수요일 저녁" },
      { text: "이번 주 토요일 오후" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음을 듣고 물음에 답하십시오.",
    num: "40. 여자는 왜 행사에 참석할 수 없습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-c02-40.mp3",
    options: [
      { text: "가족과 함께 이사를 해야 해서" },
      { text: "회사에서 야근을 해야 해서" },
      { text: "병원 예약이 있어서" },
      { text: "다른 지역으로 출장을 가야 해서" }
    ],
    correct: 3,
    points: 2.5
  }
];