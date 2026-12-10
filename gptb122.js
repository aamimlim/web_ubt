const quizMetadata = [
    {
        text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
        num: "1.",
        detail: "",
        image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-01.webp",
        audio: "",
        options: [
            { text: "여자가 물감을 섞고 있습니다." },
            { text: "여자가 종이를 자르고 있습니다." },
            { text: "여자가 벽에 그림을 걸고 있습니다." },
            { text: "여자가 붓을 씻고 있습니다." }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
        num: "2.",
        detail: "",
        image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-02.webp",
        audio: "",
        options: [
            { text: "남자가 연필을 깎고 있습니다." },
            { text: "남자가 종이를 접고 있습니다." },
            { text: "남자가 공책을 펼치고 있습니다." },
            { text: "남자가 지우개로 글씨를 지우고 있습니다." }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
        num: "3.",
        detail: "",
        image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-03.webp",
        audio: "",
        options: [
            { text: "여자가 병에 이름표를 붙이고 있습니다." },
            { text: "여자가 병에 물을 따르고 있습니다." },
            { text: "여자가 병을 상자에 넣고 있습니다." },
            { text: "여자가 병뚜껑을 열고 있습니다." }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[1~4] 다음 그림을 보고 맞는 문장을 고르십시오.",
        num: "4.",
        detail: "",
        image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-04.webp",
        audio: "",
        options: [
            { text: " " },
            { text: "남자가 식탁을 닦고 있습니다." },
            { text: "남자가 접시를 씻고 있습니다." },
            { text: "남자가 의자를 옮기고 있습니다." }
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
            { text: "비가 오<u>는데</u> 우산을 가져왔습니다." },
            { text: "비가 오<u>지만</u> 우산을 가져왔습니다." },
            { text: "비가 오<u>으니까</u> 우산을 가져왔습니다." },
            { text: "비가 오<u>어서도</u> 우산을 가져왔습니다." }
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
            { text: "회의가 시작하기 전에 자료를 나누어 주었습니다." },
            { text: "회의가 시작한 후에 자료를 나누어 주었습니다." },
            { text: "회의가 시작하는 동안에 자료를 나누어 주었습니다." },
            { text: "회의가 시작할 때까지 자료를 나누어 주었습니다." }
        ],
        correct: 1,
        points: 2.5
    },

    {
        text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
        num: "7. 이 안내문의 내용과 같은 것은 무엇입니까?",
        detail: "",
        image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-07.webp",
        audio: "",
        options: [
            { text: "토요일에도 상담을 받을 수 있습니다." },
            { text: "상담을 받으려면 신분증이 필요합니다." },
            { text: "상담 장소는 주민센터 1층입니다." },
            { text: "예약하지 않아도 상담을 받을 수 있습니다." }
        ],
        correct: 1,
        points: 2.5
    },

    {
        text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
        num: "8. 체온계와 관련 있는 것은 무엇입니까?",
        detail: "단어: 체온계",
        image: "",
        audio: "",
        options: [
            { text: "몸의 온도를 재는 데 사용합니다." },
            { text: "몸의 무게를 확인하는 데 사용합니다." },
            { text: "약을 보관하는 데 사용합니다." },
            { text: "상처를 소독하는 데 사용합니다." }
        ],
        correct: 0,
        points: 2.5
    },

    {
        text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
        num: "9. 대기표에 대한 설명으로 알맞은 것은 무엇입니까?",
        detail: "대기표",
        image: "",
        audio: "",
        options: [
            { text: "물건을 구입한 뒤 받는 종이입니다." },
            { text: "차례를 기다릴 때 순서를 알려 주는 표입니다." },
            { text: "버스나 기차를 탈 때 사용하는 표입니다." },
            { text: "물건을 다른 곳으로 보낼 때 붙이는 종이입니다." }
        ],
        correct: 1,
        points: 2.5
    },

    {
        text: "[7~10] 다음 글을 읽고 물음에 답하십시오.",
        num: "10. 위 그래프의 내용과 같은 것은 무엇입니까?",
        detail: "",
        image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-10.webp",
        audio: "",
        options: [
            { text: "캠핑을 하는 사람이 가장 많습니다." },
            { text: "낚시를 하는 사람은 요리를 하는 사람보다 많습니다." },
            { text: "독서를 하는 사람이 가장 많습니다." },
            { text: "정원 가꾸기를 하는 사람은 14%입니다." }
        ],
        correct: 2,
        points: 2.5
    },

    {
        text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
        num: "11.",
        detail: "신청서를 작성한 후 담당자에게 ______ 주십시오.",
        image: "",
        audio: "",
        options: [
            { text: "제출해" },
            { text: "구경해" },
            { text: "보관해" },
            { text: "포장해" }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
        num: "12.",
        detail: "유리 제품은 깨지기 쉬우므로 조심해서 ______ 합니다.",
        image: "",
        audio: "",
        options: [
            { text: "운반해야" },
            { text: "구경해야" },
            { text: "연습해야" },
            { text: "신청해야" }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
        num: "13.",
        detail: "참가자가 많아서 회의실을 더 큰 곳으로 ______ 했습니다.",
        image: "",
        audio: "",
        options: [
            { text: "변경" },
            { text: "반복" },
            { text: "발견" },
            { text: "출발" }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
        num: "14.",
        detail: "이 도서관에서는 다른 사람에게 방해가 되지 않도록 ______ 말해야 합니다.",
        image: "",
        audio: "",
        options: [
            { text: "조용히" },
            { text: "급하게" },
            { text: "자세히" },
            { text: "편하게" }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
        num: "15.",
        detail: "이 기계는 사용 방법을 잘 모르면 고장 날 수 있으므로 설명서를 ______ 읽으십시오.",
        image: "",
        audio: "",
        options: [
            { text: "꼼꼼히" },
            { text: "가볍게" },
            { text: "갑자기" },
            { text: "드물게" }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[11~16] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.",
        num: "16.",
        detail: "행사가 끝난 뒤에는 사용한 물품을 원래 자리에 ______ 놓으십시오.",
        image: "",
        audio: "",
        options: [
            { text: "제대로" },
            { text: "서로" },
            { text: "일찍" },
            { text: "따로" }
        ],
        correct: 0,
        points: 2.5
    },

    {
        text: "[17~18] 다음 질문에 답하십시오.",
        num: "17.",
        detail: "판매할 물건이 얼마나 남아 있는지 나타내는 수량입니다.",
        image: "",
        audio: "",
        options: [
            { text: "재고" },
            { text: "수입" },
            { text: "수출" },
            { text: "할인" }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[17~18] 다음 글을 읽고 중심 생각을 고르십시오.",
        num: "18.",
        detail: "요즘 많은 사람들이 다 쓴 물건을 버리지 않고 수리해서 다시 사용하고 있습니다. 고장 난 가전제품을 고치거나 낡은 가구를 새롭게 꾸미기도 합니다. 이렇게 하면 쓰레기를 줄일 수 있고 물건도 오래 사용할 수 있습니다.",
        image: "",
        audio: "",
        options: [
            { text: "새로운 가전제품을 구입하는 방법" },
            { text: "물건을 수리해서 다시 사용하는 좋은 점" },
            { text: "가구를 만드는 데 필요한 재료" },
            { text: "쓰레기를 버리는 장소와 시간" }
        ],
        correct: 1,
        points: 2.5
    },

    {
        text: "[19~20] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
        num: "19.",
        detail: "",
        image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-19.webp",
        audio: "",
        options: [
            { text: "활동은 매주 토요일에 진행됩니다." },
            { text: "참가하려면 참가비를 내야 합니다." },
            { text: "활동은 오전에 두 시간 동안 진행됩니다." },
            { text: "참가 신청은 중앙공원에서 해야 합니다." }
        ],
        correct: 2,
        points: 2.5
    },
    {
        text: "[19~20] 다음 글을 읽고 내용과 같은 것을 고르십시오.",
        num: "20.",
        detail: "최근 일부 지역에서는 빗물을 모아 청소나 정원 관리에 사용하고 있습니다. 건물 지붕에 내린 빗물을 저장 탱크에 모아 두었다가 필요할 때 사용하는 방법입니다. 이 물은 마시는 물로 사용할 수 없지만, 수돗물 사용량을 줄이는 데 도움이 됩니다. 다만 저장 탱크는 깨끗하게 관리해야 합니다.",
        image: "",
        audio: "",
        options: [
            { text: "모은 빗물은 바로 마셔도 됩니다." },
            { text: "빗물은 정원 관리 등에 사용할 수 있습니다." },
            { text: "빗물을 모으려면 지하수를 사용해야 합니다." },
            { text: "저장 탱크는 청소할 필요가 없습니다." }
        ],
        correct: 1,
        points: 2.5
    },

    {
        text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
        num: "21.",
        detail: "",
        image: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-21.mp3",
        options: [
            { text: "신청서" },
            { text: "신고서" },
            { text: "계산서" },
            { text: "안내서" }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[21~22] 다음을 듣고 알맞은 것을 고르십시오.",
        num: "22.",
        detail: "",
        image: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-22.mp3",
        options: [
            { text: "사용한 도구를 버리라는 말입니다." },
            { text: "사용한 도구를 닦은 뒤 보관하라는 말입니다." },
            { text: "새 도구를 보관함에서 꺼내라는 말입니다." },
            { text: "도구를 다른 사람에게 빌려주라는 말입니다." }
        ],
        correct: 1,
        points: 2.5
    },


    {
        text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
        num: "23.",
        detail: "",
        image: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-23.mp3",
        options: [
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-23-1.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-03.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-02.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-27-3.webp" }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
        num: "24.",
        detail: "",
        image: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-24.mp3",
        options: [
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-28-1.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-24-2.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-28-1.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b17-25-4.webp" }
        ],
        correct: 1,
        points: 2.5
    },
    {
        text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
        num: "25.",
        detail: "",
        image: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-25.mp3",
        options: [
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-35.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-35-4.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-25-3.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b16-03.webp" }
        ],
        correct: 2,
        points: 2.5
    },
    {
        text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
        num: "26.",
        detail: "",
        image: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-26.mp3",
        options: [
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-26-3.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b21-25-1.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b19-26-2.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-26-4.webp" }
        ],
        correct: 3,
        points: 2.5
    },
    {
        text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
        num: "27.",
        detail: "",
        image: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-27.mp3",
        options: [
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-27-1.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b12-26-3.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-01.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b14-04.webp" }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[23~28] 다음을 듣고 알맞은 그림을 고르십시오.",
        num: "28.",
        detail: "",
        image: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-28.mp3",
        options: [
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gt-b11-28-4.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-23-3.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-28-3.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b13-25-2.webp" }
        ],
        correct: 2,
        points: 2.5
    },


    {
        text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
        num: "29.",
        detail: "",
        image: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-29.mp3",
        options: [
            { text: "안내 데스크에 제출하시면 됩니다." },
            { text: "어제 이미 작성했습니다." },
            { text: "건의 내용을 읽어 보겠습니다." },
            { text: "종이를 조금 더 사겠습니다." }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
        num: "30.",
        detail: "",
        image: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-30.mp3",
        options: [
            { text: "회의는 한 시간 전에 끝났습니다." },
            { text: "예약 가능한 시간을 확인해 보겠습니다." },
            { text: "회의실이 아주 깨끗합니다." },
            { text: "화요일에는 출근하지 않았습니다." }
        ],
        correct: 1,
        points: 2.5
    },
    {
        text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
        num: "31.",
        detail: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-31.mp3",
        options: [
            { text: "건물은 저녁에 문을 닫습니다." },
            { text: "분실물은 어제 잃어버렸습니다." },
            { text: "1층 안내실로 가시면 됩니다." },
            { text: "이 건물은 새로 지었습니다." }
        ],
        correct: 2,
        points: 2.5
    },
    {
        text: "[29~32] 다음을 듣고 알맞은 대답을 고르십시오.",
        num: "32.",
        detail: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-32.mp3",
        options: [
            { text: "아직 정확한 인원은 모릅니다." },
            { text: "방문객은 오른쪽 문으로 들어옵니다." },
            { text: "오늘은 날씨가 맑습니다." },
            { text: "방문할 곳을 미리 정했습니다." }
        ],
        correct: 0,
        points: 2.5
    },


    {
        text: "[33] 다음을 듣고 이어지는 말로 알맞은 것을 고르십시오.",
        num: "33.",
        detail: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-33.mp3",
        options: [
            { text: "네, 어디에 두면 될까요?" },
            { text: "아니요, 상자를 새로 샀습니다." },
            { text: "네, 어제 이미 도착했습니다." },
            { text: "상자는 종이로 만들어졌습니다." }
        ],
        correct: 0,
        points: 2.5
    },

    {
        text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
        num: "34.",
        detail: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-34.mp3",
        options: [
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-34-1.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b6-23-1.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b10-35-4.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b11-35-4.webp" }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
        num: "35.",
        detail: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-35.mp3",
        options: [
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b3-35-1.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-35-2.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b5-02.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b6-27-1.webp" }
        ],
        correct: 1,
        points: 2.5
    },
    {
        text: "[34~36] 다음 대화를 듣고 알맞은 그림을 고르십시오.",
        num: "36.",
        detail: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-36.mp3",
        options: [
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/11/gpt-b1-34-2.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b18-35-4.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-36-3.webp" },
            { image: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b20-35-1.webp" }
        ],
        correct: 2,
        points: 2.5
    },

    {
        text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
        num: "37. 남자는 무엇을 확인하려고 합니까?",
        detail: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-37.mp3",
        options: [
            { text: "신청서의 주소" },
            { text: "신청서의 작성 날짜" },
            { text: "신분증의 사진 크기" },
            { text: "신청자의 전화번호" }
        ],
        correct: 0,
        points: 2.5
    },
    {
        text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
        num: "38. 여자는 왜 약속 장소에 늦었습니까?",
        detail: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-8.mp3",
        options: [
            { text: "길을 잘못 찾아서" },
            { text: "버스가 고장 나서" },
            { text: "약속 시간을 잊어서" },
            { text: "휴대전화를 잃어버려서" }
        ],
        correct: 1,
        points: 2.5
    },
    {
        text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
        num: "39. 두 사람은 언제 전시회를 보러 가기로 했습니까?",
        detail: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-39.mp3",
        options: [
            { text: "이번 주 목요일 오전" },
            { text: "이번 주 금요일 오후" },
            { text: "다음 주 목요일 오후" },
            { text: "다음 주 금요일 오전" }
        ],
        correct: 2,
        points: 2.5
    },
    {
        text: "[37~40] 다음 대화를 듣고 물음에 답하십시오.",
        num: "40. 여자는 왜 행사에 참석할 수 없습니까?",
        detail: "",
        audio: "https://jettyland.wordpress.com/wp-content/uploads/2026/12/gpt-b22-40.mp3",
        options: [
            { text: "가족과 함께 다른 지역에 가야 해서" },
            { text: "행사 장소를 찾지 못해서" },
            { text: "주말에 일을 해야 해서" },
            { text: "행사 신청이 끝나서" }
        ],
        correct: 0,
        points: 2.5
    }
];