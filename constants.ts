
import { QuizQuestion, DifficultyLevel } from './types';

export const QUIZ_DURATION_SECONDS = 10;
export const INITIAL_HEARTS = 3;
export const COMBO_THRESHOLD = 3;
export const CORRECT_ANSWER_POINTS = 1;
export const COMBO_BONUS_POINTS = 1;

export const QUESTIONS: QuizQuestion[] = [
  // Beginner Level (초급)
  {
    id: 'q1',
    level: DifficultyLevel.BEGINNER,
    hintCulture: '한국의 전통 명절 중 하나로, 떡국을 먹고 어른들께 세배를 하며 새해를 기념합니다.',
    hintExample: '( )에는 떡국을 먹으며 한 살 더 먹어요.',
    answer: '설날',
    explanation: '설날은 음력 1월 1일로, 한국에서 가장 중요한 명절 중 하나입니다. 가족들이 모여 떡국을 먹고 어른들께 세배를 하며 새해를 시작합니다.',
  },
  {
    id: 'q2',
    level: DifficultyLevel.BEGINNER,
    hintCulture: '한국의 매운맛을 대표하는 음식입니다. 주로 배추를 절여 고춧가루, 마늘 등으로 양념하여 만듭니다.',
    hintExample: '한국 식탁에 빠질 수 없는 기본 반찬은 바로 ( )입니다.',
    answer: '김치',
    explanation: '김치는 한국의 대표적인 발효 음식으로, 유산균이 풍부하여 건강에도 좋습니다. 종류가 매우 다양하며, 한국인의 식탁에 거의 매일 오릅니다.',
  },
  {
    id: 'q3',
    level: DifficultyLevel.BEGINNER,
    hintCulture: '고기를 구워 먹을 때 쌈장과 함께 잎에 싸서 먹는 한국인의 대표적인 채소입니다.',
    hintExample: '( )에 삼겹살과 마늘, 쌈장을 넣어 크게 한 입 먹었다.',
    answer: '상추',
    explanation: '상추는 한국에서 고기를 먹을 때 쌈 채소로 많이 활용됩니다. 신선한 상추에 고기와 쌈장을 싸 먹는 것은 한국적인 식문화의 특징입니다.',
  },
  {
    id: 'q4',
    level: DifficultyLevel.BEGINNER,
    hintCulture: '한국의 대표적인 간식 중 하나로, 매콤달콤한 고추장 양념에 쫀득한 떡을 볶아 만듭니다.',
    hintExample: '학교 앞에서 친구들과 매콤한 ( )을 사 먹었어요.',
    answer: '떡볶이',
    explanation: '떡볶이는 한국인이 사랑하는 길거리 음식입니다. 쫄깃한 떡과 매콤달콤한 소스가 어우러져 남녀노소 모두에게 인기가 많습니다.',
  },
  {
    id: 'q5',
    level: DifficultyLevel.BEGINNER,
    hintCulture: '한국의 수도이자 가장 큰 도시입니다. 고궁과 현대적인 빌딩이 공존하는 곳입니다.',
    hintExample: '한국에 오면 꼭 방문해야 할 도시는 ( )입니다.',
    answer: '서울',
    explanation: '서울은 한국의 수도이자 역사와 현대가 공존하는 매력적인 도시입니다. 경복궁, 남산타워 등 다양한 볼거리가 있습니다.',
  },

  // Intermediate Level (중급)
  {
    id: 'q6',
    level: DifficultyLevel.INTERMEDIATE,
    hintCulture: '한국의 상징적인 꽃으로, 어떤 어려움에도 굴하지 않고 끈기 있게 피어나는 모습이 민족성을 닮았다고 하여 나라 꽃이 되었습니다.',
    hintExample: '우리나라의 국화는 ( )입니다.',
    answer: '무궁화',
    explanation: '무궁화는 대한민국의 국화입니다. "영원히 피고 또 피어서 지지 않는 꽃"이라는 뜻을 담고 있으며, 한국인의 끈기와 강인함을 상징합니다.',
  },
  {
    id: 'q7',
    level: DifficultyLevel.INTERMEDIATE,
    hintCulture: '따뜻한 국물에 밥을 말아 먹는 한국의 대표적인 서민 음식입니다. 순대, 돼지국밥 등이 유명합니다.',
    hintExample: '추운 날씨에 따뜻한 ( ) 한 그릇이면 몸이 사르르 녹아요.',
    answer: '국밥',
    explanation: '국밥은 뜨거운 국물에 밥을 말아 먹는 음식으로, 한국 서민들의 든든한 한 끼 식사입니다. 지역마다 특색 있는 국밥이 발달했습니다.',
  },
  {
    id: 'q8',
    level: DifficultyLevel.INTERMEDIATE,
    hintCulture: '한국의 전통 의상으로, 명절이나 특별한 날에 주로 입습니다. 곡선이 아름다운 것이 특징입니다.',
    hintExample: '결혼식 때 신랑 신부는 아름다운 ( )을 입었습니다.',
    answer: '한복',
    explanation: '한복은 한국의 전통 의상입니다. 부드러운 곡선과 화려한 색감이 특징이며, 명절이나 결혼식 같은 특별한 날에 주로 입습니다.',
  },
  {
    id: 'q9',
    level: DifficultyLevel.INTERMEDIATE,
    hintCulture: '한국의 대표적인 전통 놀이 중 하나로, 나무판 위에 윷가락을 던져 나오는 결과에 따라 말을 움직여 승부를 겨룹니다.',
    hintExample: '설날 가족들이 모여 ( )을 하며 즐거운 시간을 보냈습니다.',
    answer: '윷놀이',
    explanation: '윷놀이는 설날에 가족들이 모여 즐기는 대표적인 민속놀이입니다. 윷가락을 던져 나오는 결과에 따라 말을 움직여 경쟁합니다.',
  },
  {
    id: 'q10',
    level: DifficultyLevel.INTERMEDIATE,
    hintCulture: '한국의 전통 가옥으로, 자연 친화적인 재료와 구조를 사용하여 여름에는 시원하고 겨울에는 따뜻한 특징을 가집니다.',
    hintExample: '북촌에 가면 아름다운 옛날 ( )들을 볼 수 있습니다.',
    answer: '한옥',
    explanation: '한옥은 한국의 전통 건축 양식으로 지어진 집을 말합니다. 자연과의 조화를 중시하며, 여름에는 시원하고 겨울에는 따뜻한 온돌 구조가 특징입니다.',
  },

  // Advanced Level (고급)
  {
    id: 'q11',
    level: DifficultyLevel.ADVANCED,
    hintCulture: '유네스코 인류무형문화유산으로 등재된 한국의 전통 음악 장르입니다. 한 명의 소리꾼이 고수(북 치는 사람)의 장단에 맞춰 긴 이야기를 노래합니다.',
    hintExample: '춘향전은 유명한 ( ) 작품 중 하나입니다.',
    answer: '판소리',
    explanation: '판소리는 한 명의 소리꾼이 북 장단에 맞춰 긴 이야기를 노래와 아니리(말), 발림(몸짓)으로 표현하는 한국의 전통 음악입니다. 유네스코 인류무형문화유산으로 지정되어 있습니다.',
  },
  {
    id: 'q12',
    level: DifficultyLevel.ADVANCED,
    hintCulture: '조선시대 서민들 사이에서 유행했던 그림으로, 주로 민간 신앙이나 풍속을 해학적으로 표현합니다. 호랑이, 까치 등이 자주 등장합니다.',
    hintExample: '이 그림은 작가가 알려지지 않은 ( )입니다.',
    answer: '민화',
    explanation: '민화는 조선시대 서민들이 주로 그리던 그림으로, 특별한 기교 없이 자유롭고 소박하게 삶의 염원이나 풍속을 담았습니다. 익살스러운 표현이 특징입니다.',
  },
  {
    id: 'q13',
    level: DifficultyLevel.ADVANCED,
    hintCulture: '네 가지 악기(꽹과리, 징, 장구, 북)로 구성된 한국의 전통 타악 합주입니다. 농악에서 발전하여 현대 공연 예술로 자리 잡았습니다.',
    hintExample: '활기찬 ( ) 공연이 축제의 시작을 알렸습니다.',
    answer: '사물놀이',
    explanation: '사물놀이는 꽹과리, 징, 장구, 북 네 가지 악기로 구성된 한국의 전통 타악 합주입니다. 역동적인 가락과 신명나는 연주로 관객들에게 큰 즐거움을 줍니다.',
  },
  {
    id: 'q14',
    level: DifficultyLevel.ADVANCED,
    hintCulture: '한국의 대표적인 현악기로, 12개의 줄을 가지고 있으며 손가락으로 뜯거나 튕겨서 소리를 냅니다. 고구려 시대부터 전해 내려왔습니다.',
    hintExample: '아름다운 ( ) 선율이 홀을 가득 채웠습니다.',
    answer: '가야금',
    explanation: '가야금은 한국의 전통 현악기로, 12개의 줄을 가지고 있습니다. 맑고 청아한 소리가 특징이며, 독주뿐만 아니라 합주에도 사용됩니다.',
  },
  {
    id: 'q15',
    level: DifficultyLevel.ADVANCED,
    hintCulture: '한국의 전통 난방 방식으로, 아궁이에 불을 때면 연기와 열기가 방바닥 아래의 구들장을 데워 방 전체를 따뜻하게 합니다.',
    hintExample: '겨울에는 ( )이 있는 방이 최고입니다.',
    answer: '온돌',
    explanation: '온돌은 한국 고유의 난방 방식으로, 방바닥 아래에 연기가 지나가는 통로를 만들어 열을 가두어 따뜻하게 하는 원리입니다. 복사열로 따뜻함을 유지합니다.',
  },
];
