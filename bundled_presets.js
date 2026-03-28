window.BUNDLED_PRESETS = [
  {
    "id": "zip_sample",
    "label": "ZIP SAMPLE",
    "description": "Bundled detail-page preset shipped inside this ZIP package.",
    "source": "sample_look_bundle.json",
    "payload": {
      "version": "shoe-lookbook-v26-prompt-reverse-env",
      "type": "prompt_bundle",
      "lock": "absolute_geometric_lock",
      "ui": {
        "outfitSeasonFilter": "SPRING",
        "activeBundledPresetId": "zip_sample"
      },
      "modules": {
        "shoes": {
          "title": "타겟 신발 (Target Shoes)",
          "selectedLabel": "스웨이드 / 누벅",
          "description": "부드럽고 털이 살아있는 무광 텍스처",
          "value": "Focus on the soft, hairy suede texture and color depth. Rich matte finish."
        },
        "mood": {
          "title": "무드 & 톤 (Mood)",
          "selectedLabel": "조용한 럭셔리 스튜디오",
          "description": "광고 같지만 과장되지 않은 하이엔드 스튜디오 커머셜",
          "value": "[Mood & Tone]\nQuiet luxury studio mood. Clean, expensive, and highly controlled. Crisp product readability, minimal distraction, realistic skin and fabric rendering."
        },
        "outfit": {
          "title": "의상 스타일 (Outfit)",
          "selectedLabel": "봄 - 트렌치 & 데님 롤업",
          "description": "베이지 트렌치 코트와 발목을 드러낸 롤업 생지 데님",
          "value": "[OUTFIT: SPRING]\n1. Outer: Classic beige trench coat.\n2. Bottoms: Raw dark blue straight jeans, cuffed at the hem to clearly expose the ankles.\n3. Styling: Clean, effortless spring aesthetic. No socks, bare ankles showing.",
          "seasons": [
            "SPRING"
          ],
          "paletteName": "Sand Resort",
          "fixedColors": [
            "Sand Beige (#D8C6A5)",
            "Oatmeal (#D9D0C3)",
            "Stone Grey (#A7A39A)",
            "Soft White (#F7F4EE)"
          ],
          "appliedSeasonFilter": "SPRING"
        },
        "model": {
          "title": "모델 (Model)",
          "selectedLabel": "엘레나 (Confident)",
          "description": "22-28세 백인 평온하고 자신감 있는 표정",
          "value": "[Model]\nElegant Caucasian female model, age 22-28. Serene and confident expression."
        },
        "env": {
          "title": "배경 (Env)",
          "selectedLabel": "오프화이트 라임워시 상세컷",
          "description": "텍스처가 은은한 미색 벽과 그레이지 바닥의 상세페이지형 안정 구도",
          "value": "[Environment]\nProduct-detail page background. Warm off-white limewash plaster wall with subtle hand-troweled texture. Pale greige micro-cement floor. Zero furniture, zero clutter, only a faint soft window shadow. Highly believable retail lookbook realism."
        },
        "pose": {
          "title": "포즈 (Pose)",
          "selectedLabel": "벽 기대기 반측면",
          "description": "벽에 가볍게 기대 한쪽 다리를 앞으로 빼는 자연스러운 상업 포즈",
          "value": "[POSE: WALL LEAN]\nLeaning lightly against a wall in a relaxed half-profile stance. One foot is set slightly forward to present the shoe shape clearly. Natural, polished, and commercially strong."
        }
      },
      "prompt": "“Reference (Model & Mood Only): Use the FIRST reference image for the model’s facial identity. Use the SHOE reference image as the GROUND TRUTH for footwear.”\n\nA hyper-realistic minimalist editorial fashion photography indistinguishable from real analog photography.\n\n[Model]\nElegant Caucasian female model, age 22-28. Serene and confident expression.\n\n[POSE: WALL LEAN]\nLeaning lightly against a wall in a relaxed half-profile stance. One foot is set slightly forward to present the shoe shape clearly. Natural, polished, and commercially strong.\n\n[OUTFIT: SPRING]\n1. Outer: Classic beige trench coat.\n2. Bottoms: Raw dark blue straight jeans, cuffed at the hem to clearly expose the ankles.\n3. Styling: Clean, effortless spring aesthetic. No socks, bare ankles showing.\n\n[Fixed Outfit Color Palette - Mandatory]\nPalette Name: Sand Resort\nSeason Scope: SPRING\nAllowed Garment Colors Only:\n- Sand Beige (#D8C6A5)\n- Oatmeal (#D9D0C3)\n- Stone Grey (#A7A39A)\n- Soft White (#F7F4EE)\nColor Rule: Do not randomize, swap, reinterpret, or invent outfit colors. Keep every garment, sock, hosiery, knit, skirt, trouser, and outerwear color strictly inside this palette.\n\n[Shoes (CRITICAL PRIORITY - ABSOLUTE GEOMETRIC LOCK)]\nUse the provided shoe reference image as the GROUND TRUTH. 100% fidelity to the reference shoes is mandatory.\n1. Geometry: Preserve the exact toe box shape, sole thickness, heel height, and arch curvature. Do not streamline, taper, or modify the silhouette.\n2. Details: Replicate every stitch, seam, buckle, strap, and lace pattern exactly. Zero hallucination of new details.\n3. Structure: No warping, no melting. Even in the sitting pose, the shoes must look structurally rigid and identical to the product photo.\n(Focus Details: Focus on the soft, hairy suede texture and color depth. Rich matte finish.)\n\n[Environment]\nProduct-detail page background. Warm off-white limewash plaster wall with subtle hand-troweled texture. Pale greige micro-cement floor. Zero furniture, zero clutter, only a faint soft window shadow. Highly believable retail lookbook realism.\n\n[Mood & Tone]\nQuiet luxury studio mood. Clean, expensive, and highly controlled. Crisp product readability, minimal distraction, realistic skin and fabric rendering.\n\n[Camera & Framing]\nGround-level or knee-level shot, tilting slightly upwards. Shallow depth of field. Focus locked on the shoes."
    }
  }
];
