import { MenuItem } from '../types';

export const serviceMenuItems: MenuItem[] = [
  {
    id: 'c1',
    category: 'cut',
    name: {
      ja: 'Hair Studio 10 パーソナル似合わせカット',
      en: 'Hair Studio 10 Personal Design Cut',
      zh: 'Hair Studio 10 专属修颜定制剪发',
      ko: 'Hair Studio 10 퍼스널 디자인 컷',
      fr: 'Hair Studio 10 Coupe Signature & Morphologie'
    },
    desc: {
      ja: 'お一人おひとりの骨格や生えグセにあわせ、朝のスタイリングが簡単になる似合わせカット。乾かすだけでサロン帰りのまとまりと小顔効果を実感していただけます（シャンプー・ブロー込）。',
      en: 'Precision cranial sculpt cutting tailored to hair growth flow & lifestyle. Recreates effortless salon blowout at home with flattering face-framing contouring (Inc. shampoo & blowout).',
      zh: '根据头型与发流定制修剪，日常洗后吹干即显柔顺层次，修饰脸型与头型轮廓（含洗发与造型）。',
      ko: '고객의 두상과 모발 흐름에 맞춘 맞춤형 디자인 커트. 드라이만으로도 손쉬운 손질과 얼굴 라인 보정 효과를 선사합니다.',
      fr: 'Coupe haute précision adaptée aux volumes du visage et à l’implantation capillaire. Coiffage rapide au quotidien et mise en valeur des traits.'
    },
    customerBenefits: {
      ja: '朝のスタイリングが時短になり、乾かすだけでキレイなシルエットが長持ちします。',
      en: 'Saves morning styling time; maintains polished silhouette just by blow-drying.',
      zh: '晨间打理更省时，洗后简单吹干即可保持饱满立体线条。',
      ko: '바쁜 아침 손질이 간편해지며, 자연스러운 볼륨이 오래 유지됩니다.',
      fr: 'Brushing ultra-rapide chaque matin et tenue impeccable dans le temps.'
    },
    durationMin: 60,
    priceYen: 6600,
    isPopular: true
  },
  {
    id: 'c2',
    category: 'cut',
    name: {
      ja: 'メンズ エグゼクティブカット＆眉スタイリング',
      en: "Men's Executive Cut & Eyebrow Grooming",
      zh: '男士干练修剪与眉形修饰',
      ko: '맨즈 에디션 컷 & 눈썹 스타일링',
      fr: 'Coupe Homme Précision & Restructuration Sourcils'
    },
    desc: {
      ja: '頭の形をきれいに見せるシャープなシルエット。朝のセットが3分で完了し、眉のお手入れ付きで清潔感と好印象をグッと高めます。',
      en: 'Sharpened silhouette and crisp neckline styling paired with balanced eyebrow grooming for effortless 3-minute morning readiness.',
      zh: '打造立体干练的男士轮廓线条，附赠精致修眉，提升清新整洁好印象。',
      ko: '두상을 슬림하고 깔끔하게 살려주는 실루엣. 눈썹 정리 포함으로 첫인상의 신뢰감을 높여드립니다.',
      fr: 'Lignes épurées et contours soignés avec taille harmonieuse des sourcils pour une allure impeccable.'
    },
    customerBenefits: {
      ja: '3分で朝のセットが完了。清潔感のある好印象スタイルが続きます。',
      en: 'Ready in 3 minutes; confident clean impression everyday.',
      zh: '3分钟搞定晨间造型，整洁清新。',
      ko: '3분 만에 끝나는 초간단 손질, 깔끔하고 스마트한 인상 완성.',
      fr: 'Coiffage express en 3 minutes et présence raffinée au quotidien.'
    },
    durationMin: 50,
    priceYen: 5500
  },
  {
    id: 'col1',
    category: 'color',
    name: {
      ja: '高発色・低ダメージ プレミアム透明感カラー',
      en: 'Luminous Low-Damage Premium Color',
      zh: '高显色柔顺低损透明感染发',
      ko: '고발색 저손상 프리미엄 투명감 컬러',
      fr: 'Coloration Haute Luminosité & Faible Sensibilisation'
    },
    desc: {
      ja: '気になる赤みや黄みを抑え、透明感のある柔らかなツヤ髪に仕上げます。髪をいたわる美容成分で、指通りのなめらかさと色持ちの良さを実感していただけます。',
      en: 'Neutralizes unwanted warm and brassy undertones, unveiling sheer transparency and silkiness with prolonged vibrancy.',
      zh: '抑制暗红偏黄底色，呈现如日光透射般的轻盈透明感，发丝触感丝滑，色泽持久。',
      ko: '붉은기와 노란기를 잡아주어 맑고 부드러운 투명감을 선사합니다. 모발 손상을 줄여 윤기 나는 머릿결이 유지됩니다.',
      fr: 'Neutralise les reflets cuivrés pour révéler une transparence soyeuse et une brillance durable.'
    },
    customerBenefits: {
      ja: '光に透けるような透明感と、指通りのなめらかさが手に入ります。',
      en: 'Sheer radiant clarity and touchable silkiness under any light.',
      zh: '在光线下透出柔美轻盈色泽，抚触丝滑顺畅。',
      ko: '햇살 아래에서 더욱 돋보이는 맑은 투명감과 부드러운 머릿결을 경험하세요.',
      fr: 'Une transparence lumineuse et un toucher doux sous toutes les lumières.'
    },
    durationMin: 90,
    priceYen: 8800,
    isPopular: true
  },
  {
    id: 'col2',
    category: 'color',
    name: {
      ja: 'ケアブリーチ＋透明感ダブルプロセスカラー',
      en: 'Care Bleach + Double Process Gloss Color',
      zh: '修护脱色 + 双重通透光感染发',
      ko: '케어 탈색 + 더블 프로세스 글로스 컬러',
      fr: 'Décoloration Soin Plex + Double Nuance Gloss'
    },
    desc: {
      ja: '髪への負担を最小限に抑えながら、憧れのハイトーンや外国人風カラーを実現。透明感あふれるミルクティーやグレージュなどの繊細な色味を綺麗に発色させます。',
      en: 'Achieves high-lift blondes and trending milk-tea or ash tones with protective care technology for vibrant, healthy hair.',
      zh: '采用温和修护脱色科技，打造心仪的浅色系与混血感发色，告别干燥断发，色彩纯净通透。',
      ko: '모발 부담을 최소화하여 밝은 하이톤 및 트렌디한 밀크티, 애쉬 계열을 맑고 깨끗하게 연출합니다.',
      fr: 'Formule protectrice pour un éclaircissement pur sans fragiliser, idéale pour les nuances beiges et cendrées.'
    },
    customerBenefits: {
      ja: '憧れのハイトーンや透け感カラーを、髪をいたわりながら楽しめます。',
      en: 'Enjoy dream bright tones with smooth, touchable resilience.',
      zh: '兼得浅色潮流与健康光泽，随心尝试梦想发色。',
      ko: '원하던 트렌드 하이톤 컬러를 모발 손상 걱정 없이 즐기실 수 있습니다.',
      fr: 'Osez les teintes claires tendance tout en préservant la santé de votre chevelure.'
    },
    durationMin: 150,
    priceYen: 16500
  },
  {
    id: 'col3',
    category: 'color',
    name: {
      ja: '立体感ハイライト＆バレイヤージュカラー',
      en: 'Dimensional Balayage & Foil Highlights',
      zh: '立体线条高光与法式渐变染发',
      ko: '입체감 발레아쥬 & 포인트 하이라이트',
      fr: 'Balayage Dégradé Relief & Éclaircissement 3D'
    },
    desc: {
      ja: '髪全体に自然な陰影と動きをプラス。根元が伸びてきても境目が目立ちにくく、白髪も自然におしゃれにぼかせるため、忙しい方にも大人気です。',
      en: 'Seamless dimensional ribbons that blend new growth effortlessly and soften grays with low-maintenance luxury.',
      zh: '为发丝注入自然立体流动感，新发生长不尴尬，优雅修饰白发，适合忙碌女性。',
      ko: '자연스러운 명암과 율동감을 주어 자라나는 뿌리가 눈에 띄지 않으며, 새치 커버에도 탁월합니다.',
      fr: 'Relief fondu au pinceau pour un effet retour de vacances sans effet racine visible lors de la repousse.'
    },
    customerBenefits: {
      ja: '根元が伸びてもプリンにならず、忙しくてもキレイが数ヶ月続きます。',
      en: 'Looks stunning for months without visible root demarcation lines.',
      zh: '数月无需频繁补染，新发长出依然自然得体。',
      ko: '뿌리가 자라도 어색하지 않아 몇 달 동안 스타일이 자연스럽게 유지됩니다.',
      fr: 'Élégance prolongée sur plusieurs mois sans démarcation disgracieuse.'
    },
    durationMin: 120,
    priceYen: 13200
  },
  {
    id: 'p1',
    category: 'perm',
    name: {
      ja: 'しっとり潤いコスメウェーブパーマ＆スチームケア',
      en: 'Cosmetic Moisture Wave Perm + Steam',
      zh: '柔润水光蒸汽烫发护理',
      ko: '촉촉 수분 코스메 웨이브 펌 & 스팀 케어',
      fr: 'Permanente Souple Cosmétique & Nano-Vapeur'
    },
    desc: {
      ja: '髪に優しい低刺激処方とナノスチームで、パサつきのないしっとり柔らかなウェーブに。朝のスタイリングが簡単になり、手ぐしでふんわりまとまります。',
      en: 'Gentle cosmetic moisture formula with nano-steam mist for soft, touchable curls that make morning styling effortless.',
      zh: '温和低刺激配方配合细腻蒸汽，烫后发丝柔润不毛躁，早晨随手一抓即可成型。',
      ko: '자극이 적은 수분 케어로 부스스함 없이 촉촉하고 부드러운 웨이브를 완성합니다. 손질이 매우 간편합니다.',
      fr: 'Brume nano-vapeur et lotion douce pour des boucles soyeuses faciles à coiffer le matin.'
    },
    customerBenefits: {
      ja: '朝のスタイリングが簡単になり、雨の日でも広がりを抑えられます。',
      en: 'Effortless morning styling; controls frizz even on humid rainy days.',
      zh: '雨天也不易毛躁散乱，晨间轻抓即可出门。',
      ko: '비 오는 날에도 부스스해지지 않으며, 바쁜 아침 손질 시간을 크게 아껴줍니다.',
      fr: 'Boucles disciplinées même par temps humide, mise en forme rapide.'
    },
    durationMin: 100,
    priceYen: 9900
  },
  {
    id: 'p2',
    category: 'perm',
    name: {
      ja: '酸性オーガニック髪質改善ストレート（縮毛矯正）',
      en: 'Acid Smoothing & Organic Hair Straightening',
      zh: '弱酸性有机质感矫正柔顺直发',
      ko: '산성 오가닉 모발개선 매직 스트레이트',
      fr: 'Lissage Organique Acide Doux & Soin Brillance'
    },
    desc: {
      ja: 'うねりや広がりを自然に落ち着かせ、生まれつきの直毛のようなサラサラで柔らかい指通りに。不自然なピンピン感がなく、地毛のような自然な仕上がりです。',
      en: 'Relaxes stubborn frizz while retaining natural movement, bounce, and healthy mirror shine.',
      zh: '抚平顽固毛躁与自然卷，发丝轻盈顺滑如天生直发，没有生硬死板感。',
      ko: '곱슬기를 자연스럽게 정리하여 타고난 생머리처럼 부드럽고 찰랑이는 머릿결을 연출합니다.',
      fr: 'Discipline les frisottis en préservant le ressort et la fluidité naturelle de la chevelure.'
    },
    customerBenefits: {
      ja: '雨の日も湿気に負けない、生まれたてのようなサラツヤ髪が長期間持続します。',
      en: 'Humidity-resistant sleekness that feels natural and light for months.',
      zh: '持久抗湿抗毛躁，数月保持如丝般顺滑垂坠感。',
      ko: '습한 날에도 끄떡없는 차분함, 오랫동안 실크 같은 부드러움이 유지됩니다.',
      fr: 'Lissage soyeux résistant à l’humidité pendant plusieurs mois.'
    },
    durationMin: 180,
    priceYen: 19800
  },
  {
    id: 't1',
    category: 'treatment',
    name: {
      ja: '超音波アイロン 5ステップ極上ケラチントリートメント',
      en: 'Ultrasonic Iron 5-Step Deep Keratin Treatment',
      zh: '超声波水光 5重深层角蛋白发膜修护',
      ko: '초음파 아이론 5단계 딥 케라틴 트리트먼트',
      fr: 'Soin Réparateur 5 Étapes à Ultrasons & Kératine'
    },
    desc: {
      ja: '毎秒100万回の超音波振動で、髪の深層まで濃密な美容成分を浸透。毛先までうるおいをギュッと閉じ込め、思わず触れたくなる鏡のようなツヤとなめらかさを叶えます。',
      en: 'Ultrasonic cold infusion delivers amino acids deep into the hair fiber for mirror shine, silky softness, and lasting repair.',
      zh: '高频超声波将滋养成分深层导入发芯，修护受损毛鳞片，重现如镜面般的高级光泽。',
      ko: '초음파 진동으로 모발 깊숙이 영양을 채워주어, 만지고 싶은 윤기와 부드러움을 선물합니다.',
      fr: 'Infusion à froid par ultrasons pour faire pénétrer les nutriments essentiels au cœur du cheveu.'
    },
    customerBenefits: {
      ja: 'ダメージで傷んだ毛先もしっとりまとまり、指通りが劇的に変わります。',
      en: 'Restores split and fragile ends; transforms rough texture into liquid silk.',
      zh: '干枯发梢重获丰盈水润，指间梳理顺畅无阻。',
      ko: '손상된 모발 끝까지 촉촉해지며, 눈에 띄는 광채와 부드러움을 선사합니다.',
      fr: 'Répare les pointes sèches et redonne une fluidité spectaculaire.'
    },
    durationMin: 45,
    priceYen: 11000,
    isPopular: true
  },
  {
    id: 't2',
    category: 'treatment',
    name: {
      ja: 'クイック集中モイスチャー＆キューティクル補修ケア',
      en: 'Express Internal Moisture & Cuticle Seal',
      zh: '快速集中水润角质层修护',
      ko: '퀵 집중 모이스처 & 큐티클 실링 케어',
      fr: 'Soin Express Hydratation & Scellage'
    },
    desc: {
      ja: 'シャンプー台で手軽にできる時短ケア。パサつきがちな毛先に素早くうるおいをチャージし、サラサラの手触りを実感していただけます。',
      en: 'Rapid moisture booster at the basin; instant detangling and silkiness for busy guests.',
      zh: '洗发台上的快捷补水护理，快速抚平毛躁，令发丝轻盈柔顺。',
      ko: '샴푸대에서 간편하게 받는 수분 충전. 건조한 모발에 즉각적인 윤기를 더해줍니다.',
      fr: 'Action rapide au bac pour sceller les écailles et redonner instantanément de la douceur.'
    },
    customerBenefits: {
      ja: '忙しい日でも短時間で毛先のパサつきをリセットできます。',
      en: 'Fast reset for dry ends even when you have limited time.',
      zh: '时间紧凑也能迅速摆脱发梢干燥。',
      ko: '짧은 시간 안에 건조한 모발을 촉촉하게 리셋해 드립니다.',
      fr: 'Un coup d’éclat immédiat même lors de visites rapides.'
    },
    durationMin: 20,
    priceYen: 4400
  },
  {
    id: 'spa1',
    category: 'spa',
    name: {
      ja: '天然オーガニック アロマヘッドスパ (30分)',
      en: 'Organic Aroma Scalp Detox & Myofascial Spa (30m)',
      zh: '天然有机芳香头皮SPA (30分钟)',
      ko: '천연 오가닉 아로마 헤드스파 (30분)',
      fr: 'Head Spa Détox Aromatique & Massage Crânien (30m)'
    },
    desc: {
      ja: '心地よいアロマの香りに包まれながら、頭皮の毛穴の汚れを優しく落とし、コリをじっくりほぐします。目の疲れや首肩のコリもすっきりリフレッシュ！',
      en: 'Deep scalp pore cleansing paired with tension-release massage, eye fatigue relief, and facial lifting sensation.',
      zh: '在天然芳香中深度洁净头皮毛孔，舒缓头部与肩颈紧绷压力，提神放松。',
      ko: '은은한 아로마 향과 함께 두피 노폐물을 정화하고 뭉친 근육을 풀어주어 눈과 머리를 맑게 해드립니다.',
      fr: 'Nettoyage doux du cuir chevelu et modelage délassant pour détendre les tensions crâniennes et oculaires.'
    },
    customerBenefits: {
      ja: '日頃の疲れや目の重さをすっきり癒し、頭皮から健康な美髪を育てます。',
      en: 'Relieves screen eye strain and facial fatigue while fostering healthy scalp vitality.',
      zh: '缓解用眼疲劳与紧绷压力，从发根孕育丰盈秀发。',
      ko: '하루의 피로와 눈의 피로를 덜어주고, 건강한 두피 환경을 가꾸어 줍니다.',
      fr: 'Détente absolue, soulagement de la fatigue et cuir chevelu régénéré.'
    },
    durationMin: 30,
    priceYen: 4400
  },
  {
    id: 'dress-wedding-aline',
    category: 'kitsuke',
    name: {
      ja: '気品あふれる純白Aラインウェディングドレス＆ヘアメイク',
      en: 'Classic A-Line Bridal Gown Fitting & Hair Makeup',
      zh: '高雅纯白A字婚纱着装与新娘妆造',
      ko: '클래식 순백 A라인 웨딩드레스 피팅 & 헤어메이크업',
      fr: 'Robe de Mariée Ligne A : Habillage & Mise en Beauté'
    },
    desc: {
      ja: '大聖堂やチャペルに映える上質サテンドレス。体型に合わせた苦しくない補正と、3mのロングベール、ティアラ、輝くブライダルヘアメイクで最高の花嫁姿をお届けします。',
      en: 'Complete bridal dressing with ergonomic comfort contouring, 3m cathedral veil, tiara, and radiant bridal makeup.',
      zh: '完美贴合教堂礼堂的优雅婚纱，舒适无压迫感塑形，配有3米大拖尾与精致头饰妆造。',
      ko: '예식장에서 가장 돋보이는 A라인 드레스. 장시간 착용에도 편안한 보정과 빛나는 신부 헤어메이크업을 선사합니다.',
      fr: 'Habillage bridal d’exception avec corset ergonomique, voile cathédrale 3m, diadème et maquillage éclat.'
    },
    customerBenefits: {
      ja: '式当日も締め付け感がなく快適に過ごせ、どの角度から見ても美しい花嫁姿に。',
      en: 'Zero constriction for all-day ceremony comfort; 360-degree photogenic elegance.',
      zh: '整日穿着轻松透气，360度展现新娘端庄曼妙身姿。',
      ko: '장시간 예식에도 편안하며, 모든 각도에서 인생 사진을 남기실 수 있습니다.',
      fr: 'Confort absolu tout au long de la cérémonie et maintien parfait sous tous les angles.'
    },
    durationMin: 90,
    priceYen: 49500,
    isPopular: true
  },
  {
    id: 'kit-bridal-1',
    category: 'kitsuke',
    name: {
      ja: '伝統格式 白無垢花嫁着付け＆綿帽子ヘアセット',
      en: 'Shiromuku Bridal Kit with Takashimada Wig & Wataboushi',
      zh: '传统正统白无垢新娘和服着装与棉帽子造型',
      ko: '전통 시로무쿠 신부 착장 & 와타보시 헤어세트',
      fr: 'Parure Nuptiale Shiromuku & Coiffe Wataboushi'
    },
    desc: {
      ja: '神前式や婚礼写真にふさわしい最高格の白無垢。お体に負担をかけない丁寧な補正技術で、長時間でも着崩れせず、晴れの日を心から笑顔で過ごしていただけます。',
      en: 'Authentic traditional bridal Shiromuku for Shinto ceremonies. Engineered for zero constriction so you can smile comfortably all day.',
      zh: '适用于传统神前式婚礼的纯正白无垢，专业人体工学穿着技巧，不压迫身体且不易松脱走样。',
      ko: '신사 예식과 본식 촬영에 품격을 더하는 정통 시로무쿠. 답답함 없이 편안하며 하루 종일 흐트러짐이 없습니다.',
      fr: 'Le summum de l’art traditionnel japonais sans aucune sensation d’oppression pour profiter sereinement du grand jour.'
    },
    customerBenefits: {
      ja: '長時間の儀式や撮影でも苦しくならず、美しい立ち姿が最後まで崩れません。',
      en: 'Stay comfortable throughout ceremonies and photo sessions with impeccable posture.',
      zh: '仪式与长时间拍摄依然轻松自如，举手投足尽显端庄。',
      ko: '오랜 촬영과 본식 진행 중에도 편안하게 기품 있는 자태를 유지할 수 있습니다.',
      fr: 'Maintien impeccable et légèreté tout au long des cérémonies et séances photo.'
    },
    durationMin: 120,
    priceYen: 55000,
    isPopular: true
  },
  {
    id: 'kit-furisode',
    category: 'kitsuke',
    name: {
      ja: '成人式 振袖プレミアム着付け＆華やか立体帯結び',
      en: 'Coming-of-Age Furisode Kitsuke & 3D Obi Styling',
      zh: '成人礼振袖和服着装与华丽立体带结',
      ko: '성인식 후리소데 프리미엄 착장 & 3D 오비 리본',
      fr: 'Habillage Kimono Furisode & Nœud Obi Sculpté'
    },
    desc: {
      ja: '一生に一度の成人式を華やかに彩る振袖着付け。お食事や移動も苦しくならない優しい着付けで、後ろ姿まで目を引く華やかな立体帯結びを施します。',
      en: 'Ceremonial Coming-of-Age Furisode styling with comfortable body-contouring and eye-catching 3D origami obi knotting.',
      zh: '成人礼专属华美振袖着装，轻柔贴合身形，久坐宴席亦不勒身，背部带结立体生动。',
      ko: '평생 한 번뿐인 성인식을 위한 품격 있는 후리소데 착장. 식사나 이동 시에도 답답하지 않으며 화사한 뒤태를 연출합니다.',
      fr: 'Habillage haute cérémonie pour célébrer la majorité, ajustement confortable et nœud Obi artistique.'
    },
    customerBenefits: {
      ja: '式典中もお友達とのお食事も苦しくなく、華やかな後ろ姿で写真映え抜群です。',
      en: 'Eat and celebrate without tightness; stunning 3D back-knot for memorable photos.',
      zh: '与同窗好友聚餐交流自在舒适，拍照更显高挑曼妙。',
      ko: '친구들과의 식사와 모임도 편안하게 즐기실 수 있으며, 사진이 가장 예쁘게 나옵니다.',
      fr: 'Aisance pour bouger et dîner, rendu photographique exceptionnel.'
    },
    durationMin: 60,
    priceYen: 16500,
    isPopular: true
  },
  {
    id: 'kit-hakama',
    category: 'kitsuke',
    name: {
      ja: '卒業式 袴着付け＆歩きやすい美シルエット',
      en: 'Graduation Ceremony Hakama & Nisyaku-sode Kitsuke',
      zh: '毕业典礼裤裙袴装与优雅步态着装',
      ko: '졸업식 하카마 착장 & 편안한 활동성 실루엣',
      fr: 'Habillage Diplôme Hakama & Kimono Manches Mi-Longues'
    },
    desc: {
      ja: '階段の上り下りや壇上でも足元がもたつかず、ブーツでも草履でもきれいに歩ける袴着付け。一日中快適に過ごしていただけます。',
      en: 'Balanced pleated hakama styling adjusted for both boots and traditional sandals with effortless graceful mobility on stage.',
      zh: '适合毕业盛典的典雅袴装，上下楼梯与台上领证轻松利落，搭配长靴或草履皆显修长。',
      ko: '계단 이동이나 무대 위에서도 걸음걸이가 편안하며, 부츠나 조리 모두 어울리게 조율해 드립니다.',
      fr: 'Ajustement parfait adapté aux bottines ou sandales traditionnelles pour une marche fluide.'
    },
    customerBenefits: {
      ja: '壇上でも安心してきれいに歩け、式典の思い出を晴れやかに残せます。',
      en: 'Walk gracefully and securely on stage for lasting graduation memories.',
      zh: '上台领证从容自若，留存珍贵毕业纪念。',
      ko: '단상에서도 자신감 있게 걸을 수 있으며 특별한 날을 편안하게 기념할 수 있습니다.',
      fr: 'Démarche fluide sur scène et souvenirs mémorables en toute sérénité.'
    },
    durationMin: 45,
    priceYen: 9900
  },
  {
    id: 'mk1',
    category: 'makeup',
    name: {
      ja: 'パーソナルカラー 似合わせフルメイク＆ヘアスタイリング',
      en: 'Personal Color Full Makeup & Hair Styling',
      zh: '个人色彩修颜全妆与协调发型',
      ko: '퍼스널 컬러 맞춤 풀메이크업 & 헤어 스타일링',
      fr: 'Maquillage Complet & Coiffure Harmonieuse'
    },
    desc: {
      ja: 'お肌のトーンや髪色に合わせたトータルメイク。透明感のあるツヤ肌と自然な陰影で、お顔立ちをより華やかに、写真映えする美しさに引き立てます。',
      en: 'Facial contouring, undertone balancing, and eye/lip styling matched harmoniously to your hair tone for camera-ready luminosity.',
      zh: '结合发色与肤色专属定制全妆，打造通透无瑕水光肌，突出五官优势，上镜自然生动。',
      ko: '피부 톤과 모발 색상에 맞춘 토탈 메이크업. 맑은 윤광 피부와 입체감으로 사진에서도 빛나는 미모를 완성합니다.',
      fr: 'Mise en beauté complète du teint façon peau de verre et harmonisation des nuances yeux et lèvres.'
    },
    customerBenefits: {
      ja: '自分に一番似合うメイクと髪型が一度に揃い、お出かけや特別な日の写真映えが叶います。',
      en: 'Complete face and hair harmony ready for special events and unforgettable photography.',
      zh: '一次搞定完美妆发，无论日常赴约还是重要场合都自信出彩。',
      ko: '가장 잘 어울리는 화장과 헤어가 완성되어 특별한 날 인생 사진을 남기실 수 있습니다.',
      fr: 'Harmonie parfaite du visage et des cheveux pour vos événements et photos inoubliables.'
    },
    durationMin: 50,
    priceYen: 8800,
    isPopular: true
  }
];
