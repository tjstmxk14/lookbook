// ============================================
// [SHOE LOOKBOOK DATABASE v26 REVERSE+ENV]
// 모듈형 DB + 의상 계절/고정 팔레트 + 확장 무드/포즈
// ============================================

window.PROMPT_DB = {
    "shoes": {
        "title": "타겟 신발 (Target Shoes)",
        "items": [
            {
                "label": "35mm 필름 (커스텀)",
                "desc": "신발 종류와 소재 직접 입력 필요",
                "val": "Focus on [Insert Shoe Type & Material Here]. Key details: [Insert Details]. Tack-sharp focus on the shoes."
            },
            {
                "label": "매트 가죽 (Smooth)",
                "desc": "고운 입자의 매트 가죽 부드럽고 균일한 텍스처",
                "val": "Focus on High-quality leather with a refined and matte finish. Soft, finely woven texture. Smooth and uniform from a distance."
            },
            {
                "label": "패딩 소재 (청키)",
                "desc": "빵빵한 볼륨감과 청키한 실루엣의 패딩 텍스처",
                "val": "Focus on Padded Boots with a chunky, voluminous silhouette. The fabric has a soft, inflated texture. Clean and clearly showcased."
            },
            {
                "label": "퍼 트리밍 (플러시)",
                "desc": "인위적이지 않고 자연스럽고 포근한 퍼 텍스처",
                "val": "Focus on Furry Flat Moccasin Slippers. The fur looks soft, plush, and tactile, not sharp and spiky. Sharp focus on shoe details."
            },
            {
                "label": "가죽 질감 강조",
                "desc": "모공과 천연 광택이 살아있는 리얼 가죽",
                "val": "Focus on the full-grain leather texture and natural pores. High fidelity material rendering."
            },
            {
                "label": "메쉬 / 테크 소재",
                "desc": "통기성 좋은 메쉬 패턴과 합성 소재 디테일",
                "val": "Focus on the breathable mesh weave patterns and synthetic overlays. Tech-wear detail."
            },
            {
                "label": "스웨이드 / 누벅",
                "desc": "부드럽고 털이 살아있는 무광 텍스처",
                "val": "Focus on the soft, hairy suede texture and color depth. Rich matte finish."
            },
            {
                "label": "에나멜 (광택)",
                "desc": "반짝이는 페이턴트 소재의 강한 반사광",
                "val": "Focus on the glossy patent leather reflection. High contrast highlights."
            },
            {
                "label": "새틴 (Satin)",
                "desc": "빛을 부드럽게 머금는 고급스러운 새틴 실크 질감",
                "val": "Focus on the luxurious satin silk texture. Soft, elegant light reflection on the fabric surface."
            },
            {
                "label": "투명 아크릴 굽",
                "desc": "빛이 투과되는 투명한 유리나 아크릴 텍스처",
                "val": "Focus on the clear, transparent acrylic heel. Light passing through the lucite material. Glass-like reflection."
            },
            {
                "label": "메탈릭 하드웨어",
                "desc": "버클 지퍼 체인 등 금속 장식의 쨍한 반사광 강조",
                "val": "Focus on the metallic hardware details like buckles and zippers. Sharp reflections and realistic metal shine."
            },
            {
                "label": "크랙 가죽 (Cracked)",
                "desc": "불규칙하게 갈라진 빈티지한 크랙 가죽 표면",
                "val": "Focus on the distressed cracked leather texture. The surface shows natural micro-fissures and vintage wear."
            },
            {
                "label": "이그조틱 스킨",
                "desc": "악어나 뱀피 같은 입체적이고 규칙적인 특수피 질감",
                "val": "Focus on the exotic animal skin texture, like crocodile or snake embossed leather. Highly detailed scales with varying glossiness."
            },
            {
                "label": "투명 PVC",
                "desc": "발등이 비치는 투명하고 매끄러운 합성 비닐 질감",
                "val": "Focus on the clear, see-through PVC upper material. High gloss and smooth synthetic surface reflecting ambient light."
            },
            {
                "label": "청키 니트 짜임",
                "desc": "두껍고 입체적인 실의 텍스처가 돋보이는 니트 소재",
                "val": "Focus on the thick, tactile chunky knit material. Visible woven thread patterns and soft fabric structure."
            },
            {
                "label": "빈티지 / 에이징",
                "desc": "오래 신은 듯한 자연스러운 오염과 변색",
                "val": "Focus on the aged, yellowed midsole and distressed details. Worn-in aesthetic."
            },
            {
                "label": "스티치 / 마감",
                "desc": "박음질 라인과 마감 처리를 초근접 촬영",
                "val": "Focus on the stitching lines and construction details. Macro shot fidelity."
            }
        ]
    },
    "mood": {
        "title": "무드 & 톤 (Mood)",
        "items": [
            {
                "label": "모노크롬 엘레강스",
                "desc": "조용하고 절제된 단색조의 우아함 코닥 포트라 400 필름",
                "val": "[Mood & Tone]\nQuiet, static, elegant, and powerfully understated. Monochromatic color scheme.\nCamera & Film: Shot on 35mm film, Kodak Portra 400. Timeless analog feel."
            },
            {
                "label": "정적인 우아함 (Static)",
                "desc": "조용하고 정적인 럭셔리 무드 신발이 유일한 주인공",
                "val": "[Mood & Tone]\nQuiet, static elegance. Minimalist fashion photograph. High-resolution, tack-sharp with subtle film grain."
            },
            {
                "label": "Y2K 미니멀 (K-Street)",
                "desc": "노력하지 않은 듯한 시크함 Y2K 감성의 상업 사진",
                "val": "[Mood & Tone]\nEffortless Chic, K-Street Fashion, Y2K Aesthetic. Radically minimal, quiet, and commercially focused. Stark simplicity."
            },
            {
                "label": "미니멀 시크 (E-commerce)",
                "desc": "조용하고 상업적인 럭셔리 무드 부드럽고 구조적인 텍스처 대비",
                "val": "[Mood & Tone]\nRadically minimal, quiet, and commercially focused. Soft & Structured minimal chic aesthetic. High-resolution, tack-sharp photograph with a subtle film grain."
            },
            {
                "label": "아날로그 소프트 (Heavy Grain)",
                "desc": "펜탁스 67 촬영 거친 입자감과 할레이션 효과",
                "val": "[Mood & Technique]\nShot on Pentax 67, 105mm f/2.4. Kodak Portra 400. Heavy medium-format film grain. Soft focus with slight halation (glow). Unretouched, candid photography."
            },
            {
                "label": "아날로그 소프트 (Pentax 67)",
                "desc": "코닥 포트라 400의 따뜻하고 거친 필름 질감 선택적 포커싱",
                "val": "[Mood & Technique]\nShot on Pentax 67, 105mm f/2.4. Kodak Portra 400 film. Authentic film grain. Selective Focus (Shoes sharp, background soft). Unretouched, candid photography."
            },
            {
                "label": "고스트 모션 (Slow Shutter)",
                "desc": "저속 셔터 촬영 몽환적인 움직임과 잔상 효과",
                "val": "[Mood & Technique]\nSlow shutter speed photography (1/15 sec). Motion blur creating a dreamy ghosting effect. Double exposure style. Ethereal atmosphere. Heavy artistic grain (Kodak Portra 400)."
            },
            {
                "label": "아날로그 필름 (Kodak)",
                "desc": "코닥 포트라 400 느낌 따뜻하고 감성적",
                "val": "[Tone & Exposure]\nSimulation of Kodak Portra 400. Soft pastels, milky whites, warm skin tones. Fine organic grain. Nostalgic atmosphere."
            },
            {
                "label": "차가운 도시 (Cold)",
                "desc": "차분하고 세련된 회색조 하이패션 화보",
                "val": "[Tone & Exposure]\nCold, quiet, restrained elegance. Neutral-gray sensibility. Cool-toned ambient atmosphere. High-fashion magazine style."
            },
            {
                "label": "흑백 다큐멘터리",
                "desc": "거친 입자감의 흑백 예술 사진",
                "val": "[Tone & Exposure]\nIlford HP5 Plus Black & White film. High contrast, gritty grain. Timeless, artistic, documentary style."
            },
            {
                "label": "골든 아워 (노을)",
                "desc": "해질녘의 따뜻한 햇살과 긴 그림자",
                "val": "[Tone & Exposure]\nGolden Hour sunlight. Low angle sun casting long shadows. Warm orange glow. Flare in the lens. Dreamy."
            },
            {
                "label": "하드 플래시",
                "desc": "직광 플래시를 터뜨린 힙하고 날것의 느낌",
                "val": "[Lighting]\nDirect Camera Flash. Hard shadows. High contrast. Raw and edgy vibe."
            },
            {
                "label": "다크 무드 럭셔리",
                "desc": "전체적으로 어둡고 신발에만 극적인 핀 조명 하이엔드 느낌",
                "val": "[Mood & Technique]\nLow-key dark luxury mood. Dramatic spotlighting only on the shoes. Deep black shadows, rich contrast. High-end editorial style."
            },
            {
                "label": "한낮의 직사광선",
                "desc": "그림자가 짙게 지는 쨍하고 날카로운 야외 조명",
                "val": "[Lighting]\nHarsh midday sunlight. Hard, sharp shadows on the ground. High contrast and crisp details."
            },
            {
                "label": "네온 시티 라이트",
                "desc": "차가운 파란색과 따뜻한 네온 핑크가 섞인 도시 밤 무드",
                "val": "[Lighting & Mood]\nCinematic night lighting. Neon city lights reflecting on surfaces. Mix of cool cyan and warm magenta tones. Cyberpunk edge."
            },
            {
                "label": "소프트 파워 테일러링",
                "desc": "부드러운 구조감의 오피스 럭셔리 담백하고 권위 있는 무드",
                "val": "[Mood & Tone]\nSoft-power tailoring mood. Polished, composed, and quietly authoritative. Neutral color story, restrained luxury, believable commercial editorial finish."
            },
            {
                "label": "조용한 럭셔리 스튜디오",
                "desc": "광고 같지만 과장되지 않은 하이엔드 스튜디오 커머셜",
                "val": "[Mood & Tone]\nQuiet luxury studio mood. Clean, expensive, and highly controlled. Crisp product readability, minimal distraction, realistic skin and fabric rendering."
            },
            {
                "label": "도시 비내린 후",
                "desc": "비가 그친 직후의 차가운 도심 공기와 반사광",
                "val": "[Mood & Tone]\nCool post-rain city mood. Damp pavement reflections, clean air, muted contrast, and a refined metropolitan calm. Cinematic but still commercially believable."
            },
            {
                "label": "뮤지엄 데이라이트",
                "desc": "갤러리 채광처럼 맑고 조용한 자연광 하이엔드 에디토리얼",
                "val": "[Mood & Tone]\nMuseum daylight mood. Spacious, calm, and polished. Soft natural skylight, precise textures, and a refined editorial stillness with no visual clutter."
            },
            {
                "label": "스포티 럭스 미니멀",
                "desc": "운동성은 남기고 전체 이미지는 정제한 프리미엄 스포츠 무드",
                "val": "[Mood & Tone]\nSport-luxe minimal mood. Clean athletic energy with premium restraint. Precise lines, lean styling, subtle motion potential, and a contemporary commercial editorial finish."
            },
            {
                "label": "스카프 시크",
                "desc": "실크 스카프와 클래식 액세서리가 주는 우아한 빈티지 시크",
                "val": "[Mood & Tone]\nScarf-chic elegance. Refined, polished, and slightly vintage in attitude. Elegant accessories, composed posture, and a timeless editorial sophistication."
            },
            {
                "label": "보헤미안 소프트 포커스",
                "desc": "과하지 않은 보헤미안 감성과 부드러운 공기감",
                "val": "[Mood & Tone]\nSoft bohemian editorial mood. Airy, textural, and romantic without becoming theatrical. Natural movement, tactile layers, and believable analog softness."
            },
            {
                "label": "사틴 로맨틱 미니멀",
                "desc": "새틴 질감이 살아나는 절제된 여성성 매끈하고 고급스러운 톤",
                "val": "[Mood & Tone]\nSatin romantic minimal mood. Feminine but controlled. Smooth highlights, graceful restraint, and a premium fashion-commercial sensibility."
            },
            {
                "label": "모노크롬 미니멀리즘",
                "desc": "한 톤 안에서 질감만 나누는 정교한 패션 커머셜",
                "val": "[Mood & Tone]\nMonochrome minimalism. Tonal dressing, texture-led contrast, and disciplined visual clarity. Looks expensive, modern, and intentionally understated."
            },
            {
                "label": "아파트 캔디드 데이",
                "desc": "실제로 사람이 사는 공간 같은 자연스러운 낮의 생활광",
                "val": "[Mood & Tone]\nApartment candid daylight mood. Lived-in, natural, and effortlessly polished. Real domestic light, believable styling, and an editorial snapshot quality."
            },
            {
                "label": "저녁 무렵 시네마틱",
                "desc": "석양 직후의 푸른 시간대 은은한 도심 영화컷",
                "val": "[Mood & Tone]\nBlue-hour cinematic mood. Subtle ambient glow, elegant contrast, and a composed evening atmosphere. Stylish and cinematic without looking synthetic."
            },
            {
                "label": "하드 플래시 매거진",
                "desc": "패션 매거진 인서트 같은 직광 플래시 선명한 그림자",
                "val": "[Mood & Tone]\nMagazine hard-flash mood. Direct flash, clean shadows, and a sharp editorial immediacy. Intentional, stylish, and grounded in real fashion photography."
            },
            {
                "label": "컨트롤드 모션",
                "desc": "움직임은 느껴지되 제품 판독성은 끝까지 유지하는 상업 톤",
                "val": "[Mood & Tone]\nControlled motion editorial mood. Energy is present, but product readability remains pristine. Movement feels intentional, refined, and commercially usable."
            },
            {
                "label": "뉴트럴 룩북 데이라이트",
                "desc": "쇼핑몰보다 상위 톤의 깨끗한 룩북 자연광",
                "val": "[Mood & Tone]\nNeutral lookbook daylight. Realistic, premium, and easy to use for commerce. Clean light, balanced contrast, and reliable product-first presentation."
            },
            {
                "label": "프렌치 스트리트 절제미",
                "desc": "꾸민 듯 안 꾸민 듯한 절제된 도회적 우아함",
                "val": "[Mood & Tone]\nRestrained Parisian street mood. Effortless, composed, and quietly elegant. The image feels editorial, expensive, and naturally styled rather than over-directed."
            },
            {
                "label": "갤러리 화이트 큐브",
                "desc": "화이트 큐브 공간처럼 잡음 없는 전시형 고급 무드",
                "val": "[Mood & Tone]\nWhite-cube gallery mood. Pure, architectural, and distraction-free. Premium composition, exact geometry, and a serious editorial clarity."
            }
        ]
    },
    "outfit": {
        "title": "의상 스타일 (Outfit)",
        "items": [
            {
                "label": "커스텀 (Sophisticated)",
                "desc": "세련되고 자연스러운 포즈에 어울리는 의상",
                "val": "[OUTFIT]\nSophisticated and natural outfit that perfectly showcases the shoes."
            },
            {
                "label": "미니멀 럭셔리 (No Accessories)",
                "desc": "장신구 없는 순수한 의상 신발 집중도 최상",
                "val": "[OUTFIT]\nMinimalist luxury outfit. No accessories. Simple, clean lines to ensure the shoe is the sole protagonist."
            },
            {
                "label": "Y2K 스트릿 (크롭 패딩)",
                "desc": "유광 크롭 패딩 + 카고 미니 스커트 + 레이어드 삭스",
                "val": "[OUTFIT]\n1. Outer: High-gloss Black Puffer Jacket (Cropped length).\n2. Top: Fitted White Baby Tee.\n3. Bottom: Black Cargo Mini Skirt.\n4. Legwear: Sheer Black Tights layered with Slouchy Black Socks."
            },
            {
                "label": "올 블랙 (텍스처 대비)",
                "desc": "앙고라 니트 + 플리츠 스커트 + 울 코트",
                "val": "[OUTFIT]\n1. Outer: Long minimalist black coat (wool/cashmere blend), draped over shoulders.\n2. Top: Soft black angora or cashmere knit sweater (fluffy texture).\n3. Bottom: Solid black pleated skirt (clean, sharp structure).\n4. Legwear: Sheer black tights."
            },
            {
                "label": "올 블랙 (울/새틴 믹스)",
                "desc": "매트한 울 터틀넥 + 광택 있는 새틴 스커트의 질감 대비",
                "val": "[OUTFIT]\n1. Top: Black matte wool turtleneck (soft fuzz visible).\n2. Bottom: Black satin midi skirt."
            },
            {
                "label": "웜톤 니트 세트",
                "desc": "크림색 오버사이즈 니트 + 오트밀 니트 스커트 + 울 양말",
                "val": "[OUTFIT]\n1. Top: Oversized Cream Chunky Knit Sweater.\n2. Bottom: Oatmeal/Beige Knit Midi Skirt.\n3. Legwear: Thick Cream Ribbed Wool Socks. Slouched slightly at ankles."
            },
            {
                "label": "와이드 팬츠 (네이비)",
                "desc": "움직임이 느껴지는 다크 네이비 와이드 팬츠",
                "val": "[OUTFIT]\n1. Top: Black Cashmere Turtleneck (Blurred motion).\n2. Bottom: Dark Navy Wide-leg Trousers. The fabric shows swishing motion trails."
            },
            {
                "label": "미디 스커트 (기본)",
                "desc": "회색 주름치마 + 흰 양말 가장 무난",
                "val": "[OUTFIT]\n1. Bottoms: A minimalistic pleated midi skirt in cool heather grey. Fabric drapes softly.\n2. Legwear: Clean white ribbed crew socks, worn slightly scrunched."
            },
            {
                "label": "데님 팬츠 (롤업)",
                "desc": "청바지 밑단을 접어 발목 노출",
                "val": "[OUTFIT]\n1. Bottoms: Vintage washed blue straight jeans. Hems are rolled up (cuffed) to show the ankles.\n2. Legwear: White crew socks showing clearly."
            },
            {
                "label": "조거 팬츠 (스웻)",
                "desc": "편안한 트레이닝 바지 신발 위로 주름짐",
                "val": "[OUTFIT]\n1. Bottoms: Grey wide-leg sweatpants. The hem stacks naturally over the shoes.\n2. Legwear: White sport socks."
            },
            {
                "label": "레깅스 (애슬레저)",
                "desc": "타이트한 레깅스 + 스포츠 양말",
                "val": "[OUTFIT]\n1. Bottoms: Black tight leggings.\n2. Legwear: White nike sports socks pulled up over the leggings. Sporty vibe."
            },
            {
                "label": "와이드 슬랙스",
                "desc": "발등을 덮는 모던한 정장 바지",
                "val": "[OUTFIT]\n1. Bottoms: Charcoal wide-leg formal slacks. Long length covering the top of the shoes. Minimalist office look."
            },
            {
                "label": "맥시 실크 드레스",
                "desc": "발목만 살짝 드러나는 길고 우아한 실크 스커트",
                "val": "[OUTFIT]\n1. Bottoms: Flowing long silk maxi skirt. The fabric softly drapes down, just barely exposing the ankles and shoes."
            },
            {
                "label": "맨다리 & 앵클릿",
                "desc": "여름 샌들에 어울리는 깨끗한 맨다리와 얇은 발목 장식",
                "val": "[OUTFIT]\n1. Bottoms: Short tailored shorts (mostly out of frame).\n2. Legwear: Bare legs with smooth glowing skin. A delicate, thin gold anklet on one ankle."
            },
            {
                "label": "시어 타이츠 (블랙)",
                "desc": "피부 톤이 비치는 관능적이고 세련된 얇은 검은 스타킹",
                "val": "[OUTFIT]\n1. Legwear: Sheer black pantyhose (15 denier). The natural skin tone subtly shows through the nylon."
            },
            {
                "label": "청키 울 삭스",
                "desc": "겨울 부츠나 로퍼에 어울리는 두꺼운 짜임의 양말",
                "val": "[OUTFIT]\n1. Legwear: Thick ribbed knit wool socks in cream color, worn slightly scrunched above the ankle."
            },
            {
                "label": "봄 - 트렌치 & 데님 롤업",
                "desc": "베이지 트렌치 코트와 발목을 드러낸 롤업 생지 데님",
                "val": "[OUTFIT: SPRING]\n1. Outer: Classic beige trench coat.\n2. Bottoms: Raw dark blue straight jeans, cuffed at the hem to clearly expose the ankles.\n3. Styling: Clean, effortless spring aesthetic. No socks, bare ankles showing."
            },
            {
                "label": "봄 - 플리츠 미디 스커트",
                "desc": "봄바람에 흩날리는 얇은 주름치마와 흰 양말",
                "val": "[OUTFIT: SPRING]\n1. Bottoms: Flowy, lightweight pastel pleated midi skirt. The fabric drapes softly, ending mid-calf.\n2. Legwear: Clean white ribbed cotton crew socks worn slightly scrunched."
            },
            {
                "label": "봄 - 새틴 슬립 드레스",
                "desc": "광택감 있는 샴페인 골드 실크 원피스 맨다리",
                "val": "[OUTFIT: SPRING]\n1. Bottoms: Elegant champagne-colored satin slip dress. Mid-calf length.\n2. Styling: Bare legs, smooth skin texture. Luxurious and minimalist."
            },
            {
                "label": "봄 - 파스텔 슬랙스",
                "desc": "발등을 반쯤 덮는 화사한 핀턱 와이드 슬랙스",
                "val": "[OUTFIT: SPRING]\n1. Bottoms: Light mint or pale pink wide-leg tailored trousers with front pleats. Hem lightly rests on the top of the shoes."
            },
            {
                "label": "여름 - 리넨 와이드 팬츠",
                "desc": "통기성 좋은 오트밀 컬러의 리넨 바지",
                "val": "[OUTFIT: SUMMER]\n1. Bottoms: Breathable, relaxed oatmeal linen wide-leg pants. Natural fabric wrinkles.\n2. Styling: Light, airy summer vacation mood. Hem swishes naturally around the footwear."
            },
            {
                "label": "여름 - 데님 쇼츠 & 앵클릿",
                "desc": "짧은 청바지에 맨다리 얇은 발목 체인 포인트",
                "val": "[OUTFIT: SUMMER]\n1. Bottoms: Vintage cut-off denim shorts (mostly out of frame).\n2. Styling: Sun-kissed bare legs. A delicate thin gold anklet resting naturally on the ankle."
            },
            {
                "label": "여름 - 화이트 코튼 스커트",
                "desc": "깨끗한 흰색 면 소재의 티어드 롱 스커트",
                "val": "[OUTFIT: SUMMER]\n1. Bottoms: Crisp white tiered cotton maxi skirt. The hem sits just above the ankle bone, framing the shoes perfectly."
            },
            {
                "label": "여름 - 바이크 쇼츠",
                "desc": "애슬레저 룩 타이트한 검은색 숏 레깅스에 흰 양말",
                "val": "[OUTFIT: SUMMER]\n1. Bottoms: Tight black biker shorts.\n2. Legwear: Thick white Nike or sporty crew socks pulled up mid-calf. Sporty and trendy."
            },
            {
                "label": "가을 - 오버핏 자켓 & 슬랙스",
                "desc": "모던 오피스룩 다크 그레이 셋업 수트",
                "val": "[OUTFIT: AUTUMN]\n1. Outer: Oversized dark grey tailored blazer.\n2. Bottoms: Matching dark grey straight-leg slacks. Hem is sharp and cropped right at the ankle bone to showcase the shoe design."
            },
            {
                "label": "가을 - 롱 니트 스커트",
                "desc": "포근한 질감의 브라운 골지 니트 스커트",
                "val": "[OUTFIT: AUTUMN]\n1. Bottoms: Warm chocolate brown ribbed knit midi skirt. Thick, tactile fabric texture embracing the autumn mood."
            },
            {
                "label": "가을 - 레더 자켓 & 블랙진",
                "desc": "시크한 블랙 가죽 자켓과 스트레이트 블랙 데님",
                "val": "[OUTFIT: AUTUMN]\n1. Outer: Vintage black leather biker jacket.\n2. Bottoms: Faded black straight-leg jeans with a frayed raw hem. Edgy and modern."
            },
            {
                "label": "가을 - 시어 타이츠 (블랙 15D)",
                "desc": "관능적이고 세련된 15데니아 얇은 검은 스타킹",
                "val": "[OUTFIT: AUTUMN]\n1. Legwear: Sheer black pantyhose (15 denier). The natural skin tone subtly shows through the nylon, creating a sophisticated contrast with the shoes."
            },
            {
                "label": "겨울 - 롱 코트 & 와이드",
                "desc": "발목까지 내려오는 카멜색 울 코트와 넓은 슬랙스",
                "val": "[OUTFIT: WINTER]\n1. Outer: Heavy tailored camel wool long coat sweeping near the ankles.\n2. Bottoms: Charcoal wide-leg trousers. The heavy fabric drapes over the back of the shoes but leaves the toe box clearly visible."
            },
            {
                "label": "겨울 - 코듀로이 팬츠",
                "desc": "따뜻한 골덴 소재의 크림색 일자 바지",
                "val": "[OUTFIT: WINTER]\n1. Bottoms: Thick cream-colored corduroy straight pants. Visible vertical ribbed texture. Warm and cozy."
            },
            {
                "label": "겨울 - 기모 레깅스 & 울 삭스",
                "desc": "타이트한 검은 레깅스 위로 올려 신은 두꺼운 니트 양말",
                "val": "[OUTFIT: WINTER]\n1. Bottoms: Opaque black thermal leggings.\n2. Legwear: Thick, chunky ribbed knit wool socks in oatmeal color, scrunched heavily around the ankles to pair perfectly with winter footwear."
            },
            {
                "label": "겨울 - 조거 팬츠 (스웻 라인)",
                "desc": "편안한 멜란지 그레이 트레이닝 바지",
                "val": "[OUTFIT: WINTER]\n1. Bottoms: Heavyweight melange grey sweatpants. The elastic hem is stacked naturally over the top of the shoes."
            },
            {
                "label": "소프트 파워 수트",
                "desc": "부드러운 숄더의 블레이저와 여유 있는 슬랙스, 신발이 주인공인 테일러링",
                "val": "[OUTFIT]\nSoft power tailoring. Slightly oversized blazer with relaxed shoulders, fluid straight-leg trousers cropped just above the ankle, clean inner layer, minimal jewelry. Hem and proportions are chosen to keep the shoes fully visible and dominant."
            },
            {
                "label": "벨티드 랩 테일러링",
                "desc": "랩 구조와 벨트 디테일이 허리를 정리하는 현대적 수트 룩",
                "val": "[OUTFIT]\nModern belted tailoring. Collarless or wrap-style jacket cinched at the waist, sleek midi skirt or slim trousers, polished but not corporate. Refined silhouette that frames the shoes without stealing attention."
            },
            {
                "label": "페플럼 재킷 룩",
                "desc": "허리선이 살아나는 페플럼으로 다리 비율과 신발 존재감 강화",
                "val": "[OUTFIT]\nStructured peplum jacket with a precise waistline, narrow skirt or straight trouser, crisp monochrome palette. Feminine tailoring that sharpens the leg line and naturally directs attention downward to the shoes."
            },
            {
                "label": "클래식 셔츠 & 새틴 스커트",
                "desc": "버튼다운 셔츠와 새틴 스커트의 조용한 럭셔리 조합",
                "val": "[OUTFIT]\nClassic button-down shirt slightly relaxed and half-tucked into a fluid satin midi skirt. Clean waist definition, subtle movement, restrained accessories. Elegant styling that lets the footwear anchor the entire look."
            },
            {
                "label": "프레피 가디건 & 플리츠",
                "desc": "가디건과 플리츠 스커트의 단정한 학교풍 룩",
                "val": "[OUTFIT]\nPreppy cardigan layered over a neat fitted top, scholar-style pleated skirt, tidy socks or bare ankle depending on the shoe. Polished collegiate mood with clear visual space around the footwear."
            },
            {
                "label": "트위드 재킷 & 쇼츠",
                "desc": "트위드 질감과 쇼츠 길이로 신발 노출을 극대화",
                "val": "[OUTFIT]\nCropped tweed jacket with tailored shorts. Structured texture on top, clean leg exposure below, minimal handbag. Luxurious city styling that gives the shoes strong visibility and editorial clarity."
            },
            {
                "label": "스카프 탑 리조트",
                "desc": "스카프형 상의와 간결한 하의로 여름 신발 강조",
                "val": "[OUTFIT]\nScarf-inspired top with flowing drape, lean column skirt or tailored shorts, sunlit resort minimalism. Airy and expressive up top, sharply controlled around the legs so the shoes remain the hero."
            },
            {
                "label": "린넨 셔츠 셋업",
                "desc": "통기성 좋은 린넨 셋업으로 샌들·플랫·로퍼 연출 최적화",
                "val": "[OUTFIT]\nBreathable linen shirt with matching relaxed shorts or easy trousers, sleeves softly rolled, palette in ivory, sand, oat, or stone. Warm-weather editorial look designed to make the shoes feel crisp and premium."
            },
            {
                "label": "코스탈 피셔맨",
                "desc": "해안 무드의 니트와 쇼츠, 내추럴 텍스처 중심",
                "val": "[OUTFIT]\nCoastal fisherman-inspired styling: textured knit, relaxed shorts or a breezy skirt, tactile natural fabrics, muted nautical tones. Casual-luxe composition that pairs especially well with open or structured summer footwear."
            },
            {
                "label": "나이티 드레스 레이어드",
                "desc": "순한 코튼 또는 실키 드레스에 얇은 레이어를 더한 몽환 룩",
                "val": "[OUTFIT]\nNightie-inspired dress in cotton poplin or washed silk, layered with a lightweight cardigan or soft jacket. Delicate lace or ribbon details kept tasteful. The look stays airy so the footwear defines the final attitude."
            },
            {
                "label": "시어 레이어 & 슬립 스커트",
                "desc": "비침 있는 상의와 슬립 스커트의 고급스러운 투명감",
                "val": "[OUTFIT]\nSheer layered top over a clean base, translucent or satin slip skirt, elongated proportions, subtle lingerie references handled with sophistication. Ethereal upper-body texture balanced by strong shoe emphasis below."
            },
            {
                "label": "코르셋 레이어 미니멀",
                "desc": "코르셋 또는 구조적 허리선이 포인트인 정제된 룩",
                "val": "[OUTFIT]\nMinimal corset-layer styling: sculpted waist piece over a fine knit or crisp shirt, paired with a narrow skirt or straight trouser. Controlled sensuality, architectural lines, and clear runway-style focus on the shoes."
            },
            {
                "label": "보헤미안 블라우스 & 맥시",
                "desc": "유려한 블라우스와 맥시 스커트의 부드러운 보호 감성",
                "val": "[OUTFIT]\nModern bohemian styling with a flowing blouse, lightweight knit or suede jacket, and a swishy maxi skirt. Rich texture, soft movement, and earthy tones, while the shoe area stays readable and commercially useful."
            },
            {
                "label": "자수 재킷 보호 시크",
                "desc": "자수·프린지 포인트가 있는 감각적 보호 룩",
                "val": "[OUTFIT]\nBoho-chic with an embroidered jacket or fringe detail, soft blouse, and elongated skirt or clean shorts. Romantic yet elevated. The styling adds character without overpowering the product footwear."
            },
            {
                "label": "유틸리티 카키 드레싱",
                "desc": "카키·올리브 중심의 실용적이지만 세련된 유틸리티 룩",
                "val": "[OUTFIT]\nUtility dressing in khaki, olive, stone, or sand. Functional pockets, crisp cotton, relaxed jacket, and structured shorts or tapered trousers. Practical modern styling with enough restraint to keep the shoes as focal point."
            },
            {
                "label": "워터프루프 시티",
                "desc": "레인코트·방수 재킷 기반의 도시형 기능성 룩",
                "val": "[OUTFIT]\nUrban waterproof styling with a sleek rain shell or coated trench, technical skirt or clean trouser, and a subtle utilitarian finish. Functional but polished, ideal for making the shoes feel sharp against weatherproof textures."
            },
            {
                "label": "스포트 럭스 트랙 재킷",
                "desc": "레트로 트랙 재킷과 정제된 하의의 하이로우 조합",
                "val": "[OUTFIT]\nSport-luxe formula: retro track jacket or nylon blouson paired with a refined mini skirt, tailored trouser, or clean denim. High-low balance creates energy while preserving strong product visibility on the shoes."
            },
            {
                "label": "슬림 러너 미니멀 스포츠",
                "desc": "얇은 실루엣의 러너와 어울리는 가벼운 스포츠 룩",
                "val": "[OUTFIT]\nMinimal sporty styling with a fitted top, lightweight jacket, and streamlined shorts or straight trouser. The overall silhouette is lean, fast, and clean, designed to echo slim athletic footwear without clutter."
            },
            {
                "label": "고프코어 라이트",
                "desc": "아웃도어 감성을 도시적으로 눌러 담은 절제된 룩",
                "val": "[OUTFIT]\nLight gorpcore: technical shell, compact vest or windbreaker, performance-inspired skirt or trouser, muted outdoor palette. Urbanized outdoor mood that supports rugged or sporty shoes without becoming costume-like."
            },
            {
                "label": "데님 & 포인티드 힐",
                "desc": "여유 있는 데님과 날렵한 구두의 상반된 긴장감",
                "val": "[OUTFIT]\nRelaxed denim silhouette with a simple fitted top and one polished layer such as a leather jacket or blazer. High-low dressing where the shoes provide the sophistication and visual punctuation."
            },
            {
                "label": "스트레이트 진 & 브라운 부츠",
                "desc": "직선 데님과 갈색 부츠의 안정적인 데일리 럭셔리",
                "val": "[OUTFIT]\nStraight-leg denim cropped to reveal the ankle, rich brown outerwear or knit, subtle tonal styling. Warm and grounded outfit that frames boots or structured leather shoes beautifully."
            },
            {
                "label": "조츠 & 플래드 셔팅",
                "desc": "긴 하프 데님과 체크 셔츠의 반항적인 캐주얼 룩",
                "val": "[OUTFIT]\nSummer plaid shirting with jorts, simple tank or tee underneath, intentionally casual proportions. Youthful and slightly grunge, but styled cleanly enough that the shoes still feel premium and deliberate."
            },
            {
                "label": "탱크 톱 & 와이드 슬랙스",
                "desc": "기본 탱크와 와이드 슬랙스의 런웨이형 베이직",
                "val": "[OUTFIT]\nScooped tank top with high-waisted wide-leg tailored trousers, precise waistline, and almost no accessories. A sharp modern basic that uses clean lines and negative space to spotlight the footwear."
            },
            {
                "label": "파인 앤 댄디 베스트",
                "desc": "남성복 차용 베스트와 셔츠의 정교한 젠더리스 룩",
                "val": "[OUTFIT]\nMasculine-leaning vest, crisp shirt, and sharply tailored bottom. Fine-and-dandy energy with polished restraint. The outfit communicates confidence and lets the footwear complete the character."
            },
            {
                "label": "모토 재킷 & 슬립 스커트",
                "desc": "가죽 재킷과 유동적 스커트의 대비가 강한 룩",
                "val": "[OUTFIT]\nSupple leather biker or moto jacket over a fluid slip skirt or slim dress. Tough-soft contrast, clean palette, minimal accessories. The footwear becomes the key bridge between attitude and elegance."
            },
            {
                "label": "브라운 스웨이드 미니멀",
                "desc": "초콜릿·세피아 톤의 스웨이드 중심 가을 룩",
                "val": "[OUTFIT]\nChocolate, sepia, and burgundy tones with suede or brushed textures, clean knitwear, and tailored bottom pieces. Luxurious tonal dressing that pairs naturally with premium leather or suede shoes."
            },
            {
                "label": "퍼 칼라 윈터 글램",
                "desc": "탈부착 퍼 칼라 또는 플러시 텍스처가 들어간 겨울 럭셔리",
                "val": "[OUTFIT]\nWinter glam with a soft faux-fur collar or plush textural outerwear, streamlined knit dress or fitted skirt, and restrained accessories. Cozy volume above, clear shoe visibility below."
            },
            {
                "label": "프린지 무브먼트 드레스",
                "desc": "움직임에 따라 질감이 살아나는 프린지 포인트 룩",
                "val": "[OUTFIT]\nFringe-detail dress or skirt with controlled movement, clean neckline, and refined proportions. The swaying texture adds editorial drama while the lower frame remains composed enough to sell the shoes."
            },
            {
                "label": "스테이트먼트 스커트 포뮬러",
                "desc": "조형적인 스커트를 메인으로 두되 신발도 같이 살아나는 공식",
                "val": "[OUTFIT]\nStatement skirt with sculptural volume or petal-like shape, paired with a minimal top. The styling is directional but carefully edited so the shoes still read clearly as the finishing focal element."
            },
            {
                "label": "프레피 컬러 가디건",
                "desc": "색감이 살아있는 짧은 가디건과 간결한 하의",
                "val": "[OUTFIT]\nShrunken colorful cardigan with a neat inner layer and a clean skirt or shorts. Playful prep mood, crisp proportions, and just enough color to make the shoes feel intentional rather than incidental."
            },
            {
                "label": "드롭웨이스트 시프트",
                "desc": "허리선이 내려간 실루엣으로 신발 비중을 올리는 룩",
                "val": "[OUTFIT]\nDrop-waist dress or tunic silhouette with sleek lines and understated movement. The lowered waist visually extends the lower body and increases the prominence of the shoes in the final composition."
            },
            {
                "label": "클린 화이트 셔팅",
                "desc": "백셔츠와 미니멀 하의의 가장 안전한 프리미엄 조합",
                "val": "[OUTFIT]\nCrisp white shirt, sleeves relaxed, paired with a minimal skirt or tailored trouser in ivory, black, or stone. Quiet luxury formula with maximum flexibility for almost any footwear category."
            },
            {
                "label": "모노 아이보리 세트",
                "desc": "전신 아이보리 톤으로 신발 소재감을 강조하는 룩",
                "val": "[OUTFIT]\nMonochrome ivory or bone-toned set with refined fabric contrast, minimal seams, and elegant restraint. The near-tonal styling magnifies the material, silhouette, and finish of the shoes."
            },
            {
                "label": "토마토 레드 포인트",
                "desc": "강한 레드 한 포인트로 룩의 생기를 올리는 방식",
                "val": "[OUTFIT]\nMostly neutral outfit with one vivid tomato-red item such as a cardigan, bag, skirt, or scarf accent. The color energizes the frame while the shoes remain sharp and commercially dominant."
            },
            {
                "label": "레오파드 액센트",
                "desc": "레오파드 한 조각만 섞어 신발과 스타일링 긴장감 강화",
                "val": "[OUTFIT]\nMinimal base outfit with a single leopard accent in outerwear, scarf, or hosiery. Controlled pattern usage adds character and fashion credibility without overpowering the product shot."
            },
            {
                "label": "실크 스카프 포인트",
                "desc": "허리·목·가방에 실크 스카프를 더하는 클래식 룩",
                "val": "[OUTFIT]\nClassic styling enhanced by a silk scarf worn at the neck, waist, or bag. Button-down or simple knit base, precise lower half, and a restrained palette so the footwear stays in command."
            },
            {
                "label": "콜드시즌 롱코트 공식",
                "desc": "롱코트와 니트, 정제된 하의로 만드는 겨울 세일즈 룩",
                "val": "[OUTFIT]\nLong tailored coat over fine knitwear and a clean skirt or trouser, with hems carefully selected to expose the shoes. Cold-season luxury formula that frames boots, loafers, and pumps with authority."
            },
            {
                "label": "니트 셋업 이지 럭스",
                "desc": "상하 니트 셋업으로 편안하지만 고급스러운 연출",
                "val": "[OUTFIT]\nSoft knit set with matching top and skirt or relaxed pants, elegant texture, minimal jewelry, and a calm tonal palette. Comfort-forward but polished enough for premium footwear presentation."
            },
            {
                "label": "미니멀 블랙 컬럼",
                "desc": "올블랙 수직 실루엣으로 신발 실루엣을 날카롭게 부각",
                "val": "[OUTFIT]\nAll-black column silhouette with a fitted knit or sleek top and narrow skirt or trouser. Vertical, sharp, and quietly dramatic. Ideal when the shoes need to read as sculptural and expensive."
            },
            {
                "label": "오버사이즈 블레이저 & 미니",
                "desc": "커진 상의와 짧은 하의 대비로 다리와 신발 노출 극대화",
                "val": "[OUTFIT]\nOversized blazer worn over a minimal top and micro-mini or fitted shorts. Strong shoulder line up top, long leg line below. Clean commercial formula that gives the footwear maximum air time."
            },
            {
                "label": "시티 트렌치 & 미디",
                "desc": "트렌치와 미디 길이의 단정한 도시 여성 룩",
                "val": "[OUTFIT]\nLightweight trench coat, refined midi skirt or dress, and a minimal base layer underneath. Transitional city elegance with movement at the hem that naturally reveals and elevates the shoes."
            },
            {
                "label": "블로켓 유니폼 믹스",
                "desc": "저지·미니·삭스의 유니폼 믹스로 Y2K 스포티 무드 강화",
                "val": "[OUTFIT]\nBlokette-inspired mix of sporty jersey or track element with a feminine mini skirt and styled socks. Youthful contrast, intentionally playful, but still tightly edited so the footwear remains premium on camera."
            },
            {
                "label": "발레코어 니트 랩",
                "desc": "랩 가디건과 부드러운 톤으로 발레 감성을 정제해 표현",
                "val": "[OUTFIT]\nBalletcore styling with a wrap knit, soft fitted top, slim cardigan, and a short skirt or narrow dress. Powdery neutrals and graceful lines designed to flatter delicate or feminine footwear."
            },
            {
                "label": "오피스 리프레시 스커트 수트",
                "desc": "구식 오피스룩이 아닌 세련된 2025-2026 테일러드 포뮬러",
                "val": "[OUTFIT]\nRefreshed office tailoring with a beautifully cut jacket and matching skirt separates, blouse or fine knit underneath, and a clean proportional balance. Professional, modern, and highly shoe-friendly."
            },
            {
                "label": "메탈릭 포인트 미니멀",
                "desc": "작은 메탈릭 포인트만 주는 미래적인 미니멀 룩",
                "val": "[OUTFIT]\nMinimal outfit in quiet neutrals with one metallic accent in belt, bag, or hosiery detail. Futuristic but controlled. Keeps the frame sleek while allowing the footwear to register as the core product."
            }
        ]
    },
    "model": {
        "title": "모델 (Model)",
        "items": [
            {
                "label": "엘레나 (Confident)",
                "desc": "22-28세 백인 평온하고 자신감 있는 표정",
                "val": "[Model]\nElegant Caucasian female model, age 22-28. Serene and confident expression."
            },
            {
                "label": "엘레나 (Elegant)",
                "desc": "22-28세 백인 모델 우아하고 차분한 이미지",
                "val": "[Model]\nElegant Caucasian female, age 22-28. Refined and sophisticated look."
            },
            {
                "label": "엘레나 (Y2K Chic)",
                "desc": "22-28세 백인 모델 힙하고 역동적인 Y2K 포즈",
                "val": "[Model]\nElegant Caucasian female, age 22-28. Dynamic and chic Y2K vibe. Clean and clearly showcased."
            },
            {
                "label": "엘레나 (Luxury Clean)",
                "desc": "우아한 백인 모델(22-28세) 럭셔리 이커머스에 적합한 깔끔한 포즈",
                "val": "[Model]\nElegant Caucasian female, age 22-28. Natural, elegant, and dynamic poses suitable for a luxury e-commerce gallery."
            },
            {
                "label": "엘레나 (Black Bob)",
                "desc": "검은 단발머리 바람에 흩날리는 자연스러운 텍스처",
                "val": "[Model]\nElena_V1 aesthetic. Caucasian female, 25. Chin-length black bob. Slightly messy/windblown texture. Natural skin texture with visible pores."
            },
            {
                "label": "엘레나 (Natural Bob)",
                "desc": "자연스러운 피부결의 25세 백인 헝클어진 단발머리",
                "val": "[Model]\nElena_V1 aesthetic. Caucasian female, 25. Natural skin texture. Chin-length dark brown bob. Slightly messy texture."
            },
            {
                "label": "엘레나 (Motion Blur)",
                "desc": "움직임으로 인해 얼굴이 살짝 흐릿한 신비로운 느낌",
                "val": "[Model]\nElena_V1 aesthetic. Face is slightly blurred due to movement, adding a mysterious, emotional vibe."
            },
            {
                "label": "혼혈 (Tatar) - 원본",
                "desc": "이국적이고 신비로운 마스크",
                "val": "[Model]\nStunning mixed-race female with Tatar heritage. Striking exotic beauty, high cheekbones, almond-shaped eyes. Natural dark wavy hair."
            },
            {
                "label": "한국 (Natural)",
                "desc": "청순하고 깨끗한 쇼핑몰 모델상",
                "val": "[Model]\nElegant Korean female model. Soft facial features, porcelain skin. Natural makeup. Clean and innocent vibe."
            },
            {
                "label": "서양 (Blonde)",
                "desc": "금발의 파란 눈 하이틴 무드",
                "val": "[Model]\nLovely Caucasian female model. Blonde hair, blue eyes. Sunkissed skin. Freckles. Youthful smile."
            },
            {
                "label": "중국 (Chic)",
                "desc": "도회적이고 세련된 쿨한 이미지",
                "val": "[Model]\nSophisticated Chinese female model. Sharp jawline. Trendy Douyin makeup. Sleek bun hair. Cool attitude."
            },
            {
                "label": "부분 모델 (Faceless)",
                "desc": "얼굴이 나오지 않고 오직 다리와 발에만 집중",
                "val": "[Model]\nFaceless composition. The frame is cropped from the knees or thighs down. Focus entirely on the legs and feet."
            },
            {
                "label": "혼혈 (Freckles)",
                "desc": "주근깨가 있는 개성 있고 매력적인 마스크",
                "val": "[Model]\nStriking mixed-race female model with natural freckles across her nose. Wavy textured hair. Unique and captivating beauty."
            },
            {
                "label": "태닝 스킨 (Glow)",
                "desc": "여름 화보에 어울리는 윤기 나는 구릿빛 피부",
                "val": "[Model]\nStunning model with beautifully tanned, glowing skin. Body oil highlighting the curves of her legs."
            }
        ]
    },
    "env": {
        "title": "배경 (Env)",
        "items": [
            {
                "label": "로우 월 & 콘크리트",
                "desc": "가공되지 않은 미색 벽 + 매트한 회색 콘크리트 바닥",
                "val": "[Environment]\nWall: Raw, unpolished, matte off-white wall with subtle, natural imperfections.\nFloor: Seamless, unpolished, matte concrete floor in a light grey tone.\nLighting: Soft, diffused natural light from a large, off-camera window on an overcast day."
            },
            {
                "label": "어반 미니멀 (Raw Wall)",
                "desc": "가공되지 않은 매트한 미색 벽 자연스러운 사용감",
                "val": "[Environment]\nUrban, minimalist space. Authentic and candid.\nBackground: Raw, unpolished wall with subtle imperfections. Matte off-white with slight tonal variations.\nLighting: Soft light of an overcast day. No harsh shadows."
            },
            {
                "label": "내추럴 스튜디오 (Non-Studio)",
                "desc": "완벽한 세트장이 아닌 자연광이 들어오는 리얼한 공간감",
                "val": "[Environment]\nA simple light grey wall (#D3D3D3). Non-Studio vibe. Natural ambient light (Window light aesthetic). Soft, painterly shadows."
            },
            {
                "label": "빈 방 (Minimal)",
                "desc": "깨끗한 벽과 바닥 미니멀한 공간",
                "val": "[Environment]\nA clean, empty room with matte off-white wall and a light wooden or concrete floor. Minimalist and airy space."
            },
            {
                "label": "화이트 스튜디오",
                "desc": "배경이 없는 호리존 누끼 따기 좋음",
                "val": "[Environment]\nInfinity White Studio. Pure white seamless background. High-key lighting. Zero distractions."
            },
            {
                "label": "대리석 바닥 (럭셔리)",
                "desc": "신발이 고급스럽게 반사되는 윤기 나는 대리석",
                "val": "[Environment]\nHigh-end luxury hotel lobby vibe. Highly polished marble floor with soft, subtle reflections of the shoes and ambient light."
            },
            {
                "label": "젖은 아스팔트",
                "desc": "비 온 뒤 길거리 물웅덩이에 반사되는 디테일",
                "val": "[Environment]\nWet asphalt street after rain. Small puddles reflecting the neon or ambient lights. Gritty, cinematic texture."
            },
            {
                "label": "플러시 카펫",
                "desc": "두껍고 푹신한 카펫 바닥 코지한 겨울 무드",
                "val": "[Environment]\nSoft, thick, plush carpet in a neutral cream tone. The shoes sink slightly into the texture."
            },
            {
                "label": "빈티지 우드 플로어",
                "desc": "오래된 나무 마루 따뜻한 아날로그 텍스처",
                "val": "[Environment]\nVintage hardwood floor with visible wood grain and scuff marks. Warm, rustic atmosphere."
            },
            {
                "label": "트래버틴 스톤",
                "desc": "구멍이 송송 뚫린 고급스러운 석회암 벽과 바닥",
                "val": "[Environment]\nHigh-end architectural space featuring porous travertine stone surfaces. Natural, warm beige tones with rich, organic textures."
            },
            {
                "label": "반투명 유리 (Frosted)",
                "desc": "뒤가 은은하게 비치는 모던한 반투명 유리 배경",
                "val": "[Environment]\nFrosted glass background illuminated from behind. Soft, diffused, hazy ambient space. Ultra-modern and sleek."
            },
            {
                "label": "구겨진 실크 천",
                "desc": "무심하게 구겨진 고급스러운 실크나 새틴 직물 위",
                "val": "[Environment]\nResting on top of elegantly crumpled silk or satin fabric. Rich folds catching the light, creating luxurious shadows."
            },
            {
                "label": "브러시드 메탈",
                "desc": "결이 살아있는 차가운 스틸 느낌의 인더스트리얼 질감",
                "val": "[Environment]\nIndustrial chic setting with brushed stainless steel surfaces. Cold, reflective, and highly textured metallic background."
            },
            {
                "label": "거친 샌드스톤",
                "desc": "사막의 모래바위처럼 입자가 굵고 거친 벽면",
                "val": "[Environment]\nRough, heavily textured sandstone surface. Gritty and organic, providing a stark contrast to smooth shoe materials."
            },
            {
                "label": "라임워시 미니멀",
                "desc": "텍스처가 살아있는 우아한 미색 라임워시 페인트 벽",
                "val": "[Environment]\nA radically minimalist studio space. Background is a textured limewash plaster wall in warm off-white (ecru) tones. Soft, diffused ambient lighting creating elegant, painterly shadows. Zero clutter."
            },
            {
                "label": "석고 갤러리 벤치",
                "desc": "갤러리 느낌의 매끄러운 석고 벤치 위 안정적인 구도",
                "val": "[Environment]\nThe model is interacting with a sleek, monolithic white plaster plinth/bench. Gallery-like clean aesthetics. Matte concrete floor. Directional soft light highlighting the architectural geometry of the bench."
            },
            {
                "label": "그라데이션 호리존",
                "desc": "배경선이 없는 완벽한 소프트 스튜디오 무드",
                "val": "[Environment]\nHigh-end editorial studio setup. Seamless cyclorama wall with a smooth, soft gradient from pure white to light dove grey. No visible corners or edges. Flawless commercial lighting."
            },
            {
                "label": "물결 반사 (Caustics)",
                "desc": "바닥에 일렁이는 물결 그림자가 비치는 몽환적 스튜디오",
                "val": "[Environment]\nMinimalist space illuminated by water caustics lighting. Soft, organic ripples of light and shadow reflecting on a clean neutral wall and floor, evoking a serene, aquatic luxury atmosphere."
            },
            {
                "label": "그림자 유희 (Window Light)",
                "desc": "블라인드나 나뭇잎 사이로 떨어지는 서정적인 빛과 그림자",
                "val": "[Environment]\nWarm, natural afternoon sunlight slicing through a window blind or tree leaves, casting strong, graphic shadows (chiaroscuro) on a plain beige wall and warm oak floor. Emotional and cinematic."
            },
            {
                "label": "다크 월넛 우드",
                "desc": "깊이감 있는 어두운 톤의 고급 원목 마루 바닥",
                "val": "[Environment]\nStanding on a rich, dark walnut hardwood floor with natural grain patterns. The background is a soft, out-of-focus dark charcoal wall. High contrast luxury mood, grounding the footwear visually."
            },
            {
                "label": "트래버틴 모놀리스",
                "desc": "차분하고 무게감 있는 천연 트래버틴 스톤 텍스처",
                "val": "[Environment]\nSurrounded by large, monolithic slabs of porous travertine stone. Earthy, warm beige tones. The natural texture of the rock provides a grounded, organic contrast to the shoes."
            },
            {
                "label": "매트 콘크리트 (어반)",
                "desc": "차가운 도시 느낌의 가공되지 않은 회색 콘크리트",
                "val": "[Environment]\nRaw, unpolished matte concrete floor and walls. Urban brutalist minimalism. Cool light-grey tones with subtle industrial imperfections. Soft overcast lighting filling the space evenly."
            },
            {
                "label": "소프트 드레이핑 천",
                "desc": "바닥에 부드럽게 깔린 두꺼운 리넨이나 캔버스 천",
                "val": "[Environment]\nThe ground is covered with heavily draped, unbleached linen or raw canvas fabric. Deep, soft folds in the material create a tactile, artistic landscape beneath the shoes."
            },
            {
                "label": "블러 스튜디오",
                "desc": "배경을 완전히 날려버린 극한의 심도",
                "val": "[Environment]\nAbstract, ultra-shallow depth of field. The background is completely melted into a smooth, creamy blur of warm neutral tones (bokeh). Only the shoes and immediate floor area are in razor-sharp focus."
            }
        ]
    },
    "pose": {
        "title": "포즈 (Pose)",
        "items": [
            {
                "label": "내추럴 포즈 (Sophisticated)",
                "desc": "서 있거나 앉아있는 자연스럽고 세련된 포즈",
                "val": "[POSE]\nSophisticated and natural pose (e.g., standing, sitting) that perfectly showcases the shoes."
            },
            {
                "label": "세일즈 포즈 (Showcase)",
                "desc": "신발 판매를 위한 다양한 정적 포즈",
                "val": "[POSE]\nVarious poses suitable for showcasing the shoes for sales. Full-body shot taken from a slight distance."
            },
            {
                "label": "럭셔리 이커머스 포즈",
                "desc": "자연스럽고 우아한 포즈 서기 앉기 걸터앉기",
                "val": "[POSE]\nA variety of natural, elegant, and dynamic poses suitable for a luxury e-commerce gallery.\nExamples: Standing in a relaxed pose, casually sitting on the floor, or perching on a low concrete block."
            },
            {
                "label": "동적 블러 (Walking/Spinning)",
                "desc": "걷거나 도는 순간의 잔상 상체는 흐릿하고 신발은 선명함",
                "val": "[POSE (Dynamic Blur)]\nThe model is walking briskly or spinning slowly. Double exposure effect. Faint ghost of previous position.\nCRITICAL: Upper body is ethereal/blurred, but SHOES are perfectly sharp and anchored."
            },
            {
                "label": "바닥 앉기 (강조)",
                "desc": "신발이 카메라 바로 앞에 위치함 원근감",
                "val": "[POSE (Sitting & Shoe-Dominant)]\nSitting comfortably on the floor. Legs extended forward or knees bent. Shoes are in the foreground, closer to the lens.\nForced Perspective: The shoe closest to the lens appears dominant."
            },
            {
                "label": "서기 (기본)",
                "desc": "전신 비율과 전체적인 핏 확인용",
                "val": "[POSE]\nGraceful standing pose. One foot slightly extended forward to showcase the shoe. Relaxed hands."
            },
            {
                "label": "다리 꼬기",
                "desc": "의자에 앉아 우아하게 다리를 꼰 모습",
                "val": "[POSE]\nSitting on a chair. Legs elegantly crossed at the knee. Side profile of the shoe is clearly visible."
            },
            {
                "label": "로우 앵글",
                "desc": "바닥에서 위로 올려다봄 다리가 길어보임",
                "val": "[POSE]\nExtreme Low Angle (Worm's eye view). Shooting upwards from the ground. Legs look elongated."
            },
            {
                "label": "계단 오르기",
                "desc": "계단에 한 발을 올려 뒷굽과 발목 라인을 강조",
                "val": "[POSE]\nStepping up on a concrete stair. Weight is on the front foot highlighting the arch and heel profile of the shoe."
            },
            {
                "label": "스트랩 고쳐 신기",
                "desc": "손이 프레임에 들어와 신발을 만지는 찰나의 캔디드",
                "val": "[POSE]\nCandid moment. The model is reaching down with one hand to adjust the shoe strap or lace. Intimate and natural."
            },
            {
                "label": "하이 앵글 (내려다보기)",
                "desc": "위에서 아래로 찍어 신발 앞코와 발등이 돋보임",
                "val": "[POSE & ANGLE]\nHigh angle shot looking down at the feet. The model is standing straight. Focuses on the toe box and top design of the footwear."
            },
            {
                "label": "발뒤꿈치 들기 (Tip-toe)",
                "desc": "까치발을 들어 아킬레스건과 구두 라인 텐션 극대화",
                "val": "[POSE]\nStanding on tiptoes. High tension in the calves and ankles. Emphasizes the curve of the foot and the structure of the shoe."
            },
            {
                "label": "완벽한 측면 실루엣 (Profile)",
                "desc": "신발의 옆태와 굽 모양이 정확히 90도로 떨어지는 구도",
                "val": "[POSE & ANGLE]\nStrict 90-degree side profile shot of the feet. The exact curvature of the arch, heel height, and sole silhouette are perfectly captured."
            },
            {
                "label": "발바닥 노출 (Sole Reveal)",
                "desc": "걸을 때 뒤에서 찍어 밑창 바닥이 보이는 구도",
                "val": "[POSE & ANGLE]\nWalking away from the camera. The back foot is lifted, revealing the bottom of the outsole (tread pattern) clearly to the lens."
            },
            {
                "label": "앞코 매크로 크롭 (Toe-box)",
                "desc": "발등부터 앞코까지만 화면에 꽉 차게 잡는 극초근접샷",
                "val": "[POSE & COMPOSITION]\nExtreme macro close-up. The frame is tightly cropped around the toe-box and vamp of the shoe. The rest of the body is out of frame."
            },
            {
                "label": "발목 크로스 (Ankle Cross)",
                "desc": "서 있는 상태에서 발목을 X자로 교차해 두 신발을 밀착시킴",
                "val": "[POSE]\nStanding with legs closely crossed at the ankles (X-shape). Both shoes are pushed together in the center of the frame, showing different angles of each shoe."
            },
            {
                "label": "탑다운 플랫레이 (Top-down)",
                "desc": "바닥에 누운 상태 위에서 아래로 다리와 신발을 내려다봄",
                "val": "[POSE & ANGLE]\nBird's-eye view. The model is lying flat on the ground. Shooting straight down from above, capturing the top-down geometry of the shoes."
            },
            {
                "label": "크롭: 무릎 아래 (안정성 최상)",
                "desc": "상체를 날리고 다리와 신발만 화면에 가득 채움",
                "val": "[POSE & COMPOSITION: MACRO LEGS]\nThe frame is tightly cropped from the knees down. NO upper body visible. The focus is 100% on the structural lines of the legs, ankles, and how the shoes fit. Extremely stable geometry."
            },
            {
                "label": "서기: 발끝 포인트 (세일즈)",
                "desc": "한쪽 발을 카메라 쪽으로 뻗어 신발 앞코 강조",
                "val": "[POSE: TOE POINT]\nStanding straight. One leg is extended forward with the toe slightly pointed towards the camera lens. This elongates the leg line and puts the primary focus on the vamp and toe box of the shoe."
            },
            {
                "label": "서기: 완벽한 측면 (세일즈)",
                "desc": "카메라와 90도 각도로 서서 아치와 굽 라인 노출",
                "val": "[POSE: PERFECT PROFILE]\nThe feet are positioned strictly at a 90-degree angle to the camera. Side profile shot. The exact curvature of the sole, the heel height, and the ankle silhouette are perfectly showcased."
            },
            {
                "label": "서기: 워킹 뒷모습 (세일즈)",
                "desc": "카메라를 등지고 걷는 순간 뒷굽 디테일 캡처",
                "val": "[POSE: WALKING AWAY]\nShot from behind. The model is mid-stride walking away from the lens. The back foot is slightly lifted, showing the back of the heel, the ankle counter, and a glimpse of the outsole tread."
            },
            {
                "label": "앉기: 벤치 크로스 (세일즈)",
                "desc": "의자에 앉아 다리를 교차 옆태를 우아하게 노출",
                "val": "[POSE: BENCH CROSS]\nSitting on a minimalist stool. Legs are elegantly crossed right at the knee. The side profile of the top shoe is sharply visible against the background. Relaxed but commercial."
            },
            {
                "label": "앉기: 계단 걸터앉기 (세일즈)",
                "desc": "한 발은 아래 한 발은 위에 두어 입체감 부여",
                "val": "[POSE: STAIR PERCH]\nSitting casually on a low concrete step. One foot is resting flat on the ground level, while the other is pulled back on the step above. Shows both the front and side angles of the shoes simultaneously."
            },
            {
                "label": "디테일: 손으로 스트랩 터치",
                "desc": "시선을 유도하기 위해 손이 구두 장식을 만지는 찰나",
                "val": "[POSE: STRAP ADJUSTMENT]\nCandid commercial moment. The camera is aimed down at the shoes. A hand enters the frame, delicately adjusting the shoelace or ankle strap. Draws the viewer's eye directly to the shoe's hardware/details."
            },
            {
                "label": "앵글: 익스트림 로우 앵글",
                "desc": "바닥에서 위로 쏘아올려 다리가 무한히 길어 보임",
                "val": "[POSE: WORM'S EYE VIEW]\nExtreme low angle shot, with the camera placed almost on the floor pointing slightly upwards. Gives the shoes a powerful, monumental presence and drastically elongates the leg proportions."
            },
            {
                "label": "앵글: 탑다운 플랫레이 (세일즈)",
                "desc": "위에서 수직으로 내려다봐 발등과 실루엣 전체 조망",
                "val": "[POSE: TOP-DOWN BIRD'S EYE]\nShooting directly straight down from above. The model is standing still. Captures the exact top-down geometric footprint of the shoes, the toe shape, and how the hemline falls."
            },
            {
                "label": "움직임: 걷는 잔상 (세일즈)",
                "desc": "배경과 다리는 흔들리되 신발에만 핀이 정확히 맞음",
                "val": "[POSE: ANCHORED MOTION]\nThe model is walking swiftly. The legs and fabric show a beautiful, dynamic motion blur, BUT the leading shoe hitting the ground is frozen in tack-sharp focus. Highly editorial."
            },
            {
                "label": "벽 기대기 반측면",
                "desc": "벽에 가볍게 기대 한쪽 다리를 앞으로 빼는 자연스러운 상업 포즈",
                "val": "[POSE: WALL LEAN]\nLeaning lightly against a wall in a relaxed half-profile stance. One foot is set slightly forward to present the shoe shape clearly. Natural, polished, and commercially strong."
            },
            {
                "label": "핸즈 인 포켓 워크",
                "desc": "주머니에 손을 넣고 걸어오는 담백한 에디토리얼 워킹",
                "val": "[POSE: POCKET WALK]\nWalking toward the camera with both hands in pockets. Stride is calm and measured. The lead shoe remains cleanly readable while the posture feels effortless and real."
            },
            {
                "label": "의자 역방향 앉기",
                "desc": "의자에 비스듬히 걸터앉아 다리선과 신발 옆태를 동시에 보여줌",
                "val": "[POSE: REVERSE CHAIR]\nSeated sideways on a simple chair with the torso turned slightly away. One leg extends forward so the side profile of the shoe stays visible and elegant."
            },
            {
                "label": "스툴 발목 교차",
                "desc": "낮은 스툴에 앉아 발목만 교차해 신발 두 짝을 정갈하게 모음",
                "val": "[POSE: STOOL ANKLE CROSS]\nSitting on a low stool with ankles crossed neatly. Both shoes sit close together near the visual center, revealing the upper lines and outer profile in a refined way."
            },
            {
                "label": "한쪽 무릎 굽힘 서기",
                "desc": "한쪽 무릎을 살짝 굽혀 발등과 앞코 각도를 자연스럽게 노출",
                "val": "[POSE: SOFT KNEE BEND]\nStanding with one knee subtly bent and the weight shifted to the back leg. The front shoe is angled naturally to reveal the toe shape, vamp, and ankle line."
            },
            {
                "label": "로우 벤치 옆앉기",
                "desc": "낮은 벤치에 옆으로 앉아 다리를 길게 빼는 고급 룩북 포즈",
                "val": "[POSE: SIDE BENCH SEAT]\nSeated sideways on a low bench with both legs extended diagonally. The pose lengthens the silhouette and keeps the shoes cleanly exposed in profile."
            },
            {
                "label": "계단 내려오기",
                "desc": "내려오는 순간 앞발과 뒤꿈치 라인이 자연스럽게 잡히는 동선 포즈",
                "val": "[POSE: STAIR DESCENT]\nCaptured while stepping down a shallow stair. The front foot lands first while the trailing foot lifts slightly, showing both the vamp and heel structure in motion."
            },
            {
                "label": "코트 자락 스윙 워크",
                "desc": "겉옷 자락만 살짝 움직이며 신발은 또렷하게 남기는 워킹",
                "val": "[POSE: COAT SWING WALK]\nWalking with a gentle swing in the coat hem. Fabric motion adds editorial energy, but the shoes remain clearly resolved and commercially legible."
            },
            {
                "label": "턴 직전 피벗",
                "desc": "몸을 돌기 직전 발끝이 회전하는 찰나를 잡는 세련된 컷",
                "val": "[POSE: PIVOT TURN]\nA poised pivot just before turning the body. One foot anchors while the other rotates slightly, revealing the shape of the toe, outsole edge, and heel line in a refined way."
            },
            {
                "label": "한 발 블록 업",
                "desc": "낮은 블록 위에 한 발을 올려 굽과 아치 라인을 부각",
                "val": "[POSE: ONE FOOT ON BLOCK]\nOne foot is placed on a low block while the other remains grounded. This reveals the arch, heel height, and sidewall structure clearly without feeling forced."
            },
            {
                "label": "벤치 앞숙임 스트랩 확인",
                "desc": "앉은 상태에서 신발 스트랩이나 끈을 점검하는 현실적 순간",
                "val": "[POSE: SEATED STRAP CHECK]\nSeated on a bench, leaning forward slightly to check the strap or lace. The gesture feels practical and candid, while the shoes stay central and sharply described."
            },
            {
                "label": "벽 옆 긴 보폭",
                "desc": "벽을 따라 긴 보폭으로 지나가며 신발 실루엣을 선명하게 남김",
                "val": "[POSE: LONG STRIDE PASS]\nTaking a long stride parallel to the wall. The leading leg opens the silhouette, giving the shoes a strong editorial presence while preserving realistic body movement."
            },
            {
                "label": "뒤돌아보기 반걸음",
                "desc": "몸은 앞으로 가고 시선만 뒤를 보는 반걸음 무드 컷",
                "val": "[POSE: HALF STEP GLANCE]\nA half step forward with the upper body subtly turned back. The gesture creates a natural editorial mood while keeping the footwear presentation clean and grounded."
            },
            {
                "label": "바닥 측면 좌식",
                "desc": "바닥에 옆으로 앉아 무릎을 접고 신발 앞코와 옆면을 동시에 노출",
                "val": "[POSE: FLOOR SIDE SEAT]\nSeated on the floor in a side-facing pose with knees bent naturally. The nearest shoe reveals the toe box while the second shoe shows the side profile and heel line."
            },
            {
                "label": "양발 평행 정렬",
                "desc": "양발을 거의 평행하게 두어 대칭적이고 카탈로그 친화적인 포즈",
                "val": "[POSE: PARALLEL STANCE]\nStanding with both feet placed in a clean parallel stance. Symmetrical, disciplined, and highly useful for reading toe shape, width, and overall silhouette."
            },
            {
                "label": "무릎 아래 워킹 크롭",
                "desc": "무릎 아래만 프레임에 넣어 제품 집중도를 끌어올린 이동 컷",
                "val": "[POSE: KNEE-DOWN WALK]\nCropped from the knees down while walking. The composition removes distractions and keeps all attention on stride, shoe geometry, and product detail."
            },
            {
                "label": "손끝으로 코트 칼라 터치",
                "desc": "상체 제스처는 최소만 두고 하체와 신발에 힘을 주는 포즈",
                "val": "[POSE: COLLAR TOUCH]\nStanding still with a subtle fingertip touch on the coat collar. The upper-body gesture stays minimal so the visual emphasis remains on the legs, stance, and shoes."
            },
            {
                "label": "측면 프로필 워킹",
                "desc": "옆으로 스쳐 지나가듯 걸어 신발의 측면 실루엣을 가장 안정적으로 노출",
                "val": "[POSE: SIDE PROFILE WALK]\nWalking across frame in a strict side profile. The shoe silhouette, heel height, and sole curvature remain highly readable with a polished editorial rhythm."
            },
            {
                "label": "한쪽 발끝 들기 정지",
                "desc": "정지 상태에서 한쪽 발뒤꿈치만 살짝 들어 긴장감을 주는 미세 포즈",
                "val": "[POSE: MICRO TOE LIFT]\nStanding still with one heel subtly lifted off the ground. The micro-tension sharpens the ankle line and gives the shoe structure a clean, deliberate emphasis."
            }
        ]
    }
};

(function enrichOutfitModule(db) {
    if (!db || !db.outfit || !Array.isArray(db.outfit.items)) {
        throw new Error('Outfit module is missing. Cannot apply season/color enrichment.');
    }

    function normalize(value) {
        return String(value || '').toLowerCase();
    }

    function inferSeasons(item) {
        const text = `${item.label} ${item.desc} ${item.val}`;
        const normalized = normalize(text);

        if (normalized.includes('봄') || normalized.includes('spring')) return ['SPRING'];
        if (normalized.includes('여름') || normalized.includes('summer')) return ['SUMMER'];
        if (normalized.includes('가을') || normalized.includes('autumn') || normalized.includes('fall')) return ['AUTUMN'];
        if (normalized.includes('겨울') || normalized.includes('winter')) return ['WINTER'];

        if (/linen|anklet|resort|coastal|cotton maxi|biker shorts|shorts|tank top|scarf/i.test(text)) return ['SUMMER'];
        if (/trench|pleated|cardigan|shirt|white shirting|city trench|preppy/i.test(text)) return ['SPRING', 'AUTUMN'];
        if (/wool|coat|corduroy|thermal|fur|suede|longcoat|knit set|camel/i.test(text)) return ['AUTUMN', 'WINTER'];
        if (/blazer|tailoring|office|slacks|suit|wide trousers/i.test(text)) return ['SPRING', 'AUTUMN', 'WINTER'];
        if (/denim|jeans|leather jacket|moto|all black|y2k|gorp|blokette/i.test(text)) return ['AUTUMN', 'WINTER'];

        return ['SPRING', 'SUMMER', 'AUTUMN', 'WINTER'];
    }

    function palette(name, colors) {
        return { paletteName: name, colors };
    }

    function inferPalette(item) {
        const text = `${item.label} ${item.desc} ${item.val}`;
        const normalized = normalize(text);

        if (normalized.includes('tomato')) {
            return palette('Tomato Signal', [
                'Tomato Red (#D84A3A)',
                'Warm Ivory (#F2E9DD)',
                'Soft Charcoal (#3A3A3A)',
                'Muted Stone (#B9B0A2)'
            ]);
        }
        if (normalized.includes('leopard')) {
            return palette('Leopard Accent', [
                'Espresso Brown (#4A3327)',
                'Camel Tan (#B88752)',
                'Warm Sand (#D9C2A0)',
                'Soft Black (#1A1A1A)'
            ]);
        }
        if (normalized.includes('metallic')) {
            return palette('Quiet Metal', [
                'Soft Silver (#BFC4CC)',
                'Gunmetal (#5C636B)',
                'Ink Black (#141414)',
                'Cold White (#F5F7FA)'
            ]);
        }
        if (normalized.includes('brown suede') || normalized.includes('브라운 스웨이드')) {
            return palette('Sepia Suede', [
                'Chocolate Brown (#5A3B2E)',
                'Sepia Taupe (#8C6F60)',
                'Warm Cream (#EEE2D3)',
                'Burgundy Wine (#5A2230)'
            ]);
        }
        if (normalized.includes('ivory')) {
            return palette('Ivory Column', [
                'Bone Ivory (#F2EDE4)',
                'Oat Beige (#D7CBB7)',
                'Soft Stone (#B8AEA0)',
                'Warm Taupe (#93826E)'
            ]);
        }
        if (normalized.includes('satin') || normalized.includes('silk') || normalized.includes('slip')) {
            return palette('Champagne Satin', [
                'Champagne Beige (#D8C3A5)',
                'Silk Ivory (#F5EFE4)',
                'Mink Taupe (#9E8975)',
                'Soft Cocoa (#6B5647)'
            ]);
        }
        if (normalized.includes('preppy') || normalized.includes('cardigan') || normalized.includes('pleated')) {
            return palette('Prep Ledger', [
                'Navy Ink (#26334A)',
                'Cream White (#F6F1E7)',
                'Burgundy Plum (#6D2C3F)',
                'Heather Grey (#8B8E95)'
            ]);
        }
        if (normalized.includes('linen') || normalized.includes('trench') || normalized.includes('fisherman') || normalized.includes('coastal')) {
            return palette('Sand Resort', [
                'Sand Beige (#D8C6A5)',
                'Oatmeal (#D9D0C3)',
                'Stone Grey (#A7A39A)',
                'Soft White (#F7F4EE)'
            ]);
        }
        if (normalized.includes('denim') || normalized.includes('jean') || normalized.includes('jorts')) {
            return palette('Indigo Utility', [
                'Indigo Blue (#38527A)',
                'Washed Denim (#6F8FB5)',
                'Optic White (#F7F7F2)',
                'Tobacco Brown (#8A5D3B)'
            ]);
        }
        if (normalized.includes('y2k') || normalized.includes('track') || normalized.includes('blokette') || normalized.includes('sport') || normalized.includes('athleisure') || normalized.includes('runner')) {
            return palette('Urban Sport Lock', [
                'Jet Black (#111111)',
                'Optic White (#F7F7F2)',
                'Steel Grey (#7B848C)',
                'Club Navy (#24324A)'
            ]);
        }
        if (normalized.includes('boho') || normalized.includes('fringe') || normalized.includes('embroidered') || normalized.includes('suede') || normalized.includes('maxi')) {
            return palette('Earth Boheme', [
                'Olive Moss (#6D7158)',
                'Camel Sand (#B88B5A)',
                'Clay Brown (#8A5A44)',
                'Dusty Cream (#E7DCCA)'
            ]);
        }
        if (normalized.includes('black') || normalized.includes('moto') || normalized.includes('leather') || normalized.includes('dark')) {
            return palette('Monochrome Depth', [
                'Ink Black (#141414)',
                'Graphite Grey (#4A4A4A)',
                'Cool Charcoal (#2F3133)',
                'Optic White (#F4F5F7)'
            ]);
        }
        if (normalized.includes('winter') || normalized.includes('wool') || normalized.includes('knit') || normalized.includes('corduroy') || normalized.includes('camel')) {
            return palette('Warm Winter Core', [
                'Camel Beige (#B68B5C)',
                'Oat Cream (#DDD0BD)',
                'Charcoal Brown (#4A4039)',
                'Deep Olive (#5C634C)'
            ]);
        }
        if (normalized.includes('office') || normalized.includes('tailoring') || normalized.includes('blazer') || normalized.includes('slacks') || normalized.includes('suit')) {
            return palette('Soft Power Neutral', [
                'Charcoal Grey (#4F545A)',
                'Stone Beige (#C5BAAB)',
                'Soft White (#F3F0EA)',
                'Midnight Navy (#283447)'
            ]);
        }
        return palette('Quiet Editorial Neutral', [
            'Soft White (#F5F3EE)',
            'Warm Beige (#C9B8A2)',
            'Taupe Grey (#8D847A)',
            'Deep Charcoal (#3A3A3A)'
        ]);
    }

    db.outfit.items = db.outfit.items.map((item) => {
        const seasons = inferSeasons(item);
        const paletteMeta = inferPalette(item);
        return {
            ...item,
            seasons,
            paletteName: paletteMeta.paletteName,
            colors: paletteMeta.colors
        };
    });
})(window.PROMPT_DB);


(function enrichEnvironmentModule(db) {
    if (!db || !db.env || !Array.isArray(db.env.items)) return;

    const extras = [
        {
            label: '오프화이트 라임워시 상세컷',
            desc: '텍스처가 은은한 미색 벽과 그레이지 바닥의 상세페이지형 안정 구도',
            val: `[Environment]
Product-detail page background. Warm off-white limewash plaster wall with subtle hand-troweled texture. Pale greige micro-cement floor. Zero furniture, zero clutter, only a faint soft window shadow. Highly believable retail lookbook realism.`
        },
        {
            label: '뉴트럴 마이크로시멘트 스윕',
            desc: '배경과 바닥이 매끈하게 이어지는 쇼핑몰 룩북용 회베이지 스윕',
            val: `[Environment]
Neutral e-commerce sweep. Seamless warm-grey micro-cement wall and floor curve with no visible seam line. Matte finish, low reflection, premium lookbook simplicity, and reliable product-first readability.`
        },
        {
            label: '크림 플라스터 + 오크 플로어',
            desc: '따뜻한 미색 벽과 밝은 오크 바닥의 자연광 룩북',
            val: `[Environment]
Soft commercial lookbook set. Cream plaster wall with delicate tonal clouding. Light white-oak floor with subtle grain, clean and controlled. Natural daylight from one side, airy but still retail-ready.`
        },
        {
            label: '린넨 드레이프 백드롭',
            desc: '주름이 과하지 않은 중성 린넨 천 배경 텍스처 중심',
            val: `[Environment]
Neutral linen backdrop. Large off-white linen drop cloth with soft vertical drape, shallow texture, and no dramatic folds. Matte stone floor, minimal prop-free fashion-commerce presentation.`
        },
        {
            label: '소프트 섀도우 상세페이지',
            desc: '제품 상세페이지처럼 벽에 얕은 창문 그림자만 드리운 안전한 배경',
            val: `[Environment]
Detail-page friendly backdrop. Smooth off-white wall, pale warm-grey floor, and a single soft window shadow pattern drifting across the set. No busy architecture, no props, highly controllable AI-friendly realism.`
        },
        {
            label: '샌드 플라스터 코너셋',
            desc: '모래빛 석고 벽 코너와 무광 바닥의 하이엔드 쇼룸 무드',
            val: `[Environment]
Quiet showroom corner. Sand-toned plaster walls meeting in a clean corner, matte putty floor in pale beige, soft side light, shallow architectural depth, and calm premium retail realism.`
        },
        {
            label: '페일 그레이 디테일 페이지',
            desc: '차갑지 않은 연회색 배경으로 신발 판독성을 올리는 커머스 세트',
            val: `[Environment]
Pale grey detail-page setup. Slightly warm light-grey backdrop and floor, seamless and matte. Clear silhouette separation for the shoes, no harsh reflections, no distracting lines, polished e-commerce finish.`
        },
        {
            label: '트래버틴 플린스 쇼룸',
            desc: '과하지 않은 석재 플린스와 중성 배경의 프리미엄 룩북',
            val: `[Environment]
Premium showroom environment. Neutral travertine plinth with soft rounded edges placed against a warm off-white plaster wall and matte stone floor. Minimal architecture, believable luxury, excellent footwear readability.`
        },
        {
            label: '화이트 오크 쇼핑몰 룩북',
            desc: '밝은 오크 바닥과 크림 벽의 실제 쇼핑몰 촬영 같은 공간감',
            val: `[Environment]
Shopping-mall lookbook feel. Clean cream wall, white-oak floor, generous negative space, and balanced window light. Feels like a premium offline store shoot rather than a synthetic CG set.`
        },
        {
            label: '크림 타일 쇼룸',
            desc: '줄눈이 얕고 정돈된 타일 바닥의 현실적인 리테일 공간',
            val: `[Environment]
Retail showroom floor. Large-format cream tiles with very thin grout lines, smooth warm-white wall, subtle overhead ambient fill, and no other interior clutter. Controlled, realistic, and highly reproducible.`
        },
        {
            label: '텍스처 캔버스 드롭클로스',
            desc: '캔버스 천의 거친 결만 살린 빈티지 커머셜 백드롭',
            val: `[Environment]
Textured canvas backdrop. Natural cotton canvas drop cloth in warm ivory with visible weave and soft edge shadows. Neutral concrete floor, raw but refined, believable editorial-commerce hybrid.`
        },
        {
            label: '프로스트 아크릴 패널',
            desc: '반투명 아크릴 패널 뒤광으로 깊이만 주는 현대적 상세컷 배경',
            val: `[Environment]
Modern commercial backdrop. Frosted acrylic panel softly lit from behind, warm off-white floor, and restrained reflections only. Clean depth without visual chaos, ideal for premium footwear detail shots.`
        },
        {
            label: '그레이지 종이 롤 배경',
            desc: '종이 롤 특유의 부드러운 톤으로 신발 상세컷에 유리한 무대',
            val: `[Environment]
Studio paper sweep in refined greige. Smooth paper roll transitions from wall to floor with almost no crease. Matte texture, controlled light falloff, straightforward fashion e-commerce clarity.`
        },
        {
            label: '오프화이트 스투코 알코브',
            desc: '작은 니치 공간 같은 스투코 벽감으로 입체감만 살린 세트',
            val: `[Environment]
Off-white stucco alcove. Subtle shallow niche architecture, matte chalky finish, pale stone floor, and soft lateral daylight. Dimensional enough to feel premium, simple enough to remain AI-stable.`
        },
        {
            label: '매트 스톤 타일 코리도어',
            desc: '쇼룸 복도처럼 보이지만 구조는 단순한 무광 석재 바닥 배경',
            val: `[Environment]
Minimal showroom corridor feel. Matte light-stone tile floor, warm plaster wall, soft perspective lines kept simple, and diffuse commercial lighting. Fashionable but not overbuilt, reducing awkward AI geometry.`
        },
        {
            label: '오프화이트 리테일 월 패널',
            desc: '매끈한 벽 패널 디테일로 실제 매장 상세페이지 느낌 강화',
            val: `[Environment]
Retail wall-panel backdrop. Off-white wall with very subtle vertical panel rhythm, warm pale floor, no signage, no shelving, and soft premium store lighting. Looks like real branded retail photography.`
        },
        {
            label: '베이지 부클레 벤치 엣지',
            desc: '부클레 벤치 모서리만 살짝 들어와 쇼룸 느낌을 주는 배경',
            val: `[Environment]
Premium fitting-room inspired set. Warm beige boucle bench edge partially visible, soft plaster wall, clean stone floor, and generous negative space. Minimal prop usage keeps the scene realistic and stable for AI recreation.`
        },
        {
            label: '뉴트럴 피팅룸 미니멀',
            desc: '탈의실처럼 보이되 구조가 단순한 실제 쇼핑몰형 공간',
            val: `[Environment]
Minimal fitting-room style environment. Warm ivory walls, matte stone tile floor, soft curtain texture at one edge only, and clean overhead retail lighting. Realistic commerce mood without complex interior clutter.`
        }
    ];

    const existingLabels = new Set(db.env.items.map((item) => item.label));
    extras.forEach((item) => {
        if (!existingLabels.has(item.label)) db.env.items.push(item);
    });
})(window.PROMPT_DB);

(function enrichReferencePresetModule(db) {
    if (!db) return;

    if (db.model && Array.isArray(db.model.items)) {
        const hasModelRef = db.model.items.some((item) => item.label === '첨부한 모델 사진 사용');
        if (!hasModelRef) {
            db.model.items.unshift({
                label: '첨부한 모델 사진 사용',
                desc: '현재 대화에 첨부한 모델 얼굴/헤어/분위기 레퍼런스를 그대로 사용',
                val: `[Model]
Use the attached reference photo for the model's facial identity, hairstyle, age impression, and overall visual presence. Preserve the attached person's recognisable face structure and natural beauty cues while keeping the final image grounded in believable fashion photography.`
            });
        }
    }

    if (db.shoes && Array.isArray(db.shoes.items)) {
        const hasShoeRef = db.shoes.items.some((item) => item.label === '첨부한 신발 사진 사용');
        if (!hasShoeRef) {
            db.shoes.items.splice(1, 0, {
                label: '첨부한 신발 사진 사용',
                desc: '현재 대화에 첨부한 신발 사진을 절대 기준으로 고정',
                val: `Use the attached shoe photo as the absolute footwear reference. Match the exact silhouette, panels, stitching, outsole proportions, materials, and construction details from the attached image with zero redesign.`
            });
        }
    }
})(window.PROMPT_DB);
