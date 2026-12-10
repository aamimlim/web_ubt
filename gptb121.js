const quizMetadata = [

  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "1.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-01.webp",
    audio: "",
    options: [
      { text: "여자가 화판 앞에서 그림을 그리고 있습니다." },
      { text: "여자가 사진을 인화하고 있습니다." },
      { text: "여자가 종이를 가위로 자르고 있습니다." },
      { text: "여자가 벽에 그림을 걸고 있습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "2.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-02.webp",
    audio: "",
    options: [
      { text: "남자가 양파 껍질을 벗기고 있습니다." },
      { text: "남자가 감자를 으깨고 있습니다." },
      { text: "남자가 생선을 손질하고 있습니다." },
      { text: "남자가 냄비에 물을 붓고 있습니다." }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "3.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-03.webp",
    audio: "",
    options: [
      { text: "남자가 벽에 시계를 걸고 있습니다." },
      { text: "남자가 전등의 밝기를 조절하고 있습니다." },
      { text: "남자가 바닥을 빗자루로 쓸고 있습니다." },
      { text: "남자가 책상 위에 컴퓨터를 설치하고 있습니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
    num: "4.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-04.webp",
    audio: "",
    options: [
      { text: "아이가 종이비행기를 접고 있습니다." },
      { text: "아이가 색종이를 풀로 붙이고 있습니다." },
      { text: "아이가 공책에 글씨를 쓰고 있습니다." },
      { text: "아이가 장난감을 상자에 넣고 있습니다." }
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
      { text: "작업을 안전하게 <u>하도록</u> 보호 장비를 착용하십시오." },
      { text: "작업을 안전하게 <u>하니까</u> 보호 장비를 착용하십시오." },
      { text: "작업을 안전하게 <u>하면서도</u> 보호 장비를 착용하십시오." },
      { text: "작업을 안전하게 <u>한 다음에</u> 보호 장비를 착용하십시오." }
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
      { text: "손님이 오기 전에 음료를 <u>준비해 놓았습니다</u>." },
      { text: "손님이 오기 전에 음료를 <u>준비 놓았습니다</u>." },
      { text: "손님이 오기 전에 음료를 <u>준비해 놓을 어제</u>." },
      { text: "손님이 오기 전에 음료를 <u>준비하는 놓았습니다</u>." }
    ],
    correct: 0,
    points: 2.5
  },


  {
    text: "[7~10] 다음 질문에 답하십시오.",
    num: "7 다음 안내문을 읽고 알맞은 것을 고르십시오.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-07.webp",
    audio: "",
    options: [
      { text: "헌혈의 집은 일요일에도 운영합니다." },
      { text: "헌혈을 하려면 신분증을 준비해야 합니다." },
      { text: "점심시간에도 헌혈을 할 수 있습니다." },
      { text: "헌혈하기 전에는 아무것도 먹지 말아야 합니다." }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음 질문에 답하십시오.",
    num: "8. 다음 단어와 관계있는 것을 고르십시오.",
    detail: "나침반",
    image: "",
    audio: "",
    options: [
      { text: "온도" },
      { text: "방향" },
      { text: "무게" },
      { text: "속도" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[7~10] 다음 질문에 답하십시오.",
    num: "9. 다음 설명에 알맞은 단어를 고르십시오.",
    detail: "물건을 빌리거나 계약할 때 약속을 지키기 위해 미리 맡겨 두는 돈입니다.",
    image: "",
    audio: "",
    options: [
      { text: "상금" },
      { text: "월급" },
      { text: "보증금" },
      { text: "세금" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[7~10] 다음 질문에 답하십시오.",
    num: "10. 다음 자료를 보고 맞는 내용을 고르십시오.",
    detail: " ",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-10.webp",
    audio: "",
    options: [
      { text: "일식을 좋아하는 사람은 양식보다 많습니다." },
      { text: "중식을 좋아하는 사람은 한식보다 많습니다." },
      { text: "기타 메뉴를 좋아하는 사람이 가장 많습니다." },
      { text: "한식을 좋아하는 사람이 가장 많습니다." }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "11.",
    detail: "신청 기간이 지났기 때문에 더 이상 접수를 ______ 없습니다.",
    image: "",
    audio: "",
    options: [
      { text: "할" },
      { text: "볼" },
      { text: "둘" },
      { text: "탈" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "12.",
    detail: "이 제품은 물에 닿으면 고장 날 수 있으니 ______ 사용하십시오.",
    image: "",
    audio: "",
    options: [
      { text: "갑자기" },
      { text: "조심해서" },
      { text: "시끄럽게" },
      { text: "느리게" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "13.",
    detail: "발표 순서는 제비뽑기로 ______.",
    image: "",
    audio: "",
    options: [
      { text: "결정합니다" },
      { text: "배달합니다" },
      { text: "보관합니다" },
      { text: "수리합니다" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "14.",
    detail: "공장 안에서는 출입증을 목에 ______ 다녀야 합니다.",
    image: "",
    audio: "",
    options: [
      { text: "걸고" },
      { text: "씻고" },
      { text: "접고" },
      { text: "밀고" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "15.",
    detail: "개인 정보를 다른 사람에게 함부로 ______ 안 됩니다.",
    image: "",
    audio: "",
    options: [
      { text: "나누어 주면" },
      { text: "알려 주면" },
      { text: "보여 주면" },
      { text: "말하면" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
    num: "16.",
    detail: "일정이 변경되었으니 새로운 날짜를 다시 ______.",
    image: "",
    audio: "",
    options: [
      { text: "확인해 주세요" },
      { text: "구경해 주세요" },
      { text: "운반해 주세요" },
      { text: "세탁해 주세요" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[17] 다음 설명에 알맞은 단어를 고르십시오.",
    num: "17.",
    detail: "물건을 살 때 정해진 가격에서 일정한 금액을 빼 주는 것입니다.",
    image: "",
    audio: "",
    options: [
      { text: "환불" },
      { text: "할인" },
      { text: "교환" },
      { text: "배달" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[18] 다음 글을 읽고 중심 생각을 고르십시오.",
    num: "18.",
    detail: "최근 한 마을에서는 주민들이 함께 건물 벽에 그림을 그리고 있습니다. 주민들은 마을의 역사와 아름다운 풍경을 그림으로 표현합니다. 벽화가 완성된 후에는 마을을 찾는 사람들도 늘었고, 주민들도 자기 동네에 더 큰 관심을 갖게 되었습니다.",
    image: "",
    audio: "",
    options: [
      { text: "마을 주민들이 함께 벽화를 만드는 활동" },
      { text: "건물의 벽을 깨끗하게 청소하는 방법" },
      { text: "새로운 건물을 짓는 데 필요한 비용" },
      { text: "마을을 떠나는 사람들이 늘어나는 이유" }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[19] 다음 안내문을 읽고 내용과 같은 것을 고르십시오.",
    num: "19.",
    detail: "",
    image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-19.webp",
    audio: "",
    options: [
      { text: "공연은 오전 2시에 시작합니다." },
      { text: "만 5세 미만 어린이도 관람할 수 있습니다." },
      { text: "공연은 시민문화회관 소극장에서 열립니다." },
      { text: "어른 입장료가 어린이보다 저렴합니다." }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[20] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
    num: "20.",
    detail: "태양광 가로등은 낮 동안 햇빛을 이용해 전기를 저장합니다. 밤이 되면 저장한 전기로 가로등을 밝힙니다. 전선을 길게 설치할 필요가 없고 전기 사용량도 줄일 수 있어서 공원이나 산책로 등에 설치하는 경우가 많습니다. 다만 햇빛이 충분하지 않은 날이 계속되면 밝기가 약해질 수 있습니다.",
    image: "",
    audio: "",
    options: [
      { text: "태양광 가로등은 밤에 햇빛으로 전기를 만듭니다." },
      { text: "태양광 가로등은 전선을 반드시 길게 설치해야 합니다." },
      { text: "태양광 가로등은 낮에 전기를 저장해 밤에 사용합니다." },
      { text: "햇빛이 부족해도 가로등의 밝기는 항상 같습니다." }
    ],
    correct: 2,
    points: 2.5
  },

  {
    text: "[21~22] 들은 것을 고르십시오.",
    num: "21.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-21.mp3",
    options: [
      { text: "수도꼭지" },
      { text: "수도요금" },
      { text: "수도관" },
      { text: "수도계량기" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[21~22] 들은 것을 고르십시오.",
    num: "22.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-22.mp3",
    options: [
      { text: "완성된 작품은 오른쪽 선반에 올려 주세요." },
      { text: "사용한 재료는 왼쪽 상자에 넣어 주세요." },
      { text: "새로운 작품은 책상 위에 놓아 주세요." },
      { text: "작업이 끝나면 문을 열어 놓으세요." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "23.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-23.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-23-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b9-02.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "24.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-24.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-34-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b5-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-24-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "25.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-25.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-25-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-26-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b15-27-2.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "26.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-26.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-35.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-25-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-26-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-03.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "27.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-27.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-02.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-27-2.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-28-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-02.webp" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
    num: "28.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-28.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-23-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-03.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b8-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-28-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "29.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-29.mp3",
    options: [
      { text: "네, 필요한 부분만 복사하시면 됩니다." },
      { text: "아니요, 오늘은 문을 열지 않습니다." },
      { text: "저는 어제 그곳에 다녀왔습니다." },
      { text: "이 종이는 조금 두껍습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "30.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-30.mp3",
    options: [
      { text: "네, 조금 전에 도착했습니다." },
      { text: "저는 다음 주에 주문하겠습니다." },
      { text: "그 물건은 책상 아래에 있습니다." },
      { text: "아직 가격을 정하지 않았습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "31.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-31.mp3",
    options: [
      { text: "저는 매운 음식을 잘 먹지 못합니다." },
      { text: "식당은 건물 뒤쪽에 있습니다." },
      { text: "오늘은 평소보다 일찍 끝납니다." },
      { text: "그것은 어제 모두 정리했습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
    num: "32.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-32.mp3",
    options: [
      { text: "네, 마지막으로 확인하고 잠갔습니다." },
      { text: "아니요, 아직 점심을 먹지 않았습니다." },
      { text: "저쪽에 있는 것이 더 넓습니다." },
      { text: "내일 오전에 다시 오겠습니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[33] 다음을 듣고 이어지는 말로 알맞은 것을 고르십시오.",
    num: "33.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-33.mp3",
    options: [
      { text: "네, 여기 있습니다. 사용하고 돌려주세요." },
      { text: "아니요, 오늘은 날씨가 흐립니다." },
      { text: "저는 어제 저녁에 퇴근했습니다." },
      { text: "그 가게는 다음 달에 문을 엽니다." }
    ],
    correct: 0,
    points: 2.5
  },

  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "34.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-34.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-35-4.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b4-09.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-34-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-36-4.webp" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "35.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-35.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-35-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-36-1.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-01.webp" }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
    num: "36.",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-36.mp3",
    options: [
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-36.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-27-3.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-01.webp" },
      { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-36-4.webp" }
    ],
    correct: 3,
    points: 2.5
  },

  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "37. 여자는 무엇을 하려고 합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-37.mp3",
    options: [
      { text: "인터넷 사용 요금을 확인하려고 합니다." },
      { text: "새로운 컴퓨터를 구입하려고 합니다." },
      { text: "휴대전화 수리를 맡기려고 합니다." },
      { text: "전화번호를 다른 사람에게 알려 주려고 합니다." }
    ],
    correct: 0,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "38. 남자는 왜 약속 장소에 늦었습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-38.mp3",
    options: [
      { text: "길을 잘못 찾아서" },
      { text: "차가 고장 나서" },
      { text: "집에서 중요한 물건을 찾느라고" },
      { text: "버스를 오래 기다려서" }
    ],
    correct: 2,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "39. 두 사람은 무엇을 함께 하기로 했습니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-39.mp3",
    options: [
      { text: "새로운 요리 배우기" },
      { text: "사진 전시회 관람하기" },
      { text: "운동 경기 관람하기" },
      { text: "가구 구입하기" }
    ],
    correct: 1,
    points: 2.5
  },
  {
    text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
    num: "40. 여자는 왜 모임에 참석하지 못합니까?",
    detail: "",
    image: "",
    audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-40.mp3",
    options: [
      { text: "가족을 만나러 가야 해서" },
      { text: "몸이 아파서" },
      { text: "다른 약속이 있어서" },
      { text: "출장을 가야 해서" }
    ],
    correct: 3,
    points: 2.5
  }
];