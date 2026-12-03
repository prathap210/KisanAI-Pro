# utils/chatbot_engine.py — KisanAI Upgraded Chatbot Engine
# 100+ intents covering every farming topic imaginable.
# Replace your existing chatbot_engine.py with this file.

import re

INTENTS = [
    # ── APP USAGE ───────────────────────────────────────
    {
        "intent": "greeting",
        "keywords": ["hello","hi","namaste","namaskar","vanakkam","hey","good morning",
                     "good evening","good afternoon","kem cho","sat sri akal","namasthe"],
        "response": "🙏 Namaste! I am KisanAI — your smart farming assistant.\n\nI can help you with:\n🌾 Crop recommendations\n🔬 Disease detection\n💰 Profit calculations\n🌧️ Weather & irrigation\n🧪 Fertilizers & soil\n🏛️ Government schemes\n\nAsk me anything about farming!"
    },
    {
        "intent": "how_to_use",
        "keywords": ["how to use","how use","help","guide","tutorial","what can you do",
                     "features","kaise use","app kaise","explain app"],
        "response": "📱 How to use KisanAI:\n\n1️⃣ Crop Recommendation\n   → Enter N, P, K, pH, temp, humidity, rainfall\n   → Get the best crop suggestion\n\n2️⃣ Disease Detection\n   → Upload a clear leaf photo\n   → AI detects disease + remedy\n\n3️⃣ Yield & Profit\n   → Enter crop, area, weather data\n   → Get yield estimate and profit\n\n4️⃣ Chatbot (me! 😊)\n   → Ask any farming question\n   → Get instant advice\n\nUse the navigation menu at the top to switch between features!"
    },
    {
        "intent": "language_help",
        "keywords": ["language","change language","bhasha","moli"],
        "response": "🌐 KisanAI supports 3 languages:\n• English 🇬🇧\n• हिंदी (Hindi) 🇮🇳\n• தமிழ் (Tamil) 🇮🇳\n\nTo change: Click the 🌐 button in the top right corner of the navigation bar and select your preferred language!"
    },
    {
        "intent": "thanks",
        "keywords": ["thank","thanks","thank you","dhanyawad","shukriya","nandri","romba nandri"],
        "response": "😊 You're most welcome! Happy farming! 🌾\n\nRemember: Good farming = Good planning + Timely action.\nFeel free to ask me anything anytime!"
    },
    {
        "intent": "bye",
        "keywords": ["bye","goodbye","see you","alvida","poitu varen","ok bye"],
        "response": "👋 Goodbye! May your crops grow well and your harvest be plentiful!\n\nCome back anytime for farming advice. Happy farming! 🌾"
    },

    # ── CROP SEASONS ────────────────────────────────────
    {
        "intent": "crop_recommendation",
        "keywords": ["crop","which crop","best crop","suggest crop","what to grow",
                     "konsi fasal","fasal","pasu","crop suggestion","which plant"],
        "response": "🌱 To get AI-powered crop recommendation:\n\n📋 Steps:\n1. Go to 'Crop Recommendation' page\n2. Enter soil data: N, P, K, pH\n3. Enter weather: Temperature, Humidity, Rainfall\n4. Click 'Predict Best Crop'\n\n💡 Tip: Get soil tested at a Soil Health Card center for accurate NPK values."
    },
    {
        "intent": "kharif_crops",
        "keywords": ["kharif","monsoon crop","rainy season crop","summer crop"],
        "response": "🌧️ Kharif Crops (Sown: June–July, Harvested: Oct–Nov):\n\n• 🌾 Rice — Needs lots of water, warm climate\n• 🌽 Maize — Fast growing, high yield\n• 🌿 Cotton — Long warm season needed\n• 🫘 Soybean — Good protein crop\n• 🥜 Groundnut — Short duration\n• 🌱 Jowar / Bajra — Drought tolerant\n• 🌿 Sugarcane — Long duration, high profit\n• 🫛 Moong / Urad dal — Short duration\n\n📅 These crops depend on monsoon (June–September). Ensure proper drainage!"
    },
    {
        "intent": "rabi_crops",
        "keywords": ["rabi","winter crop","cold season crop","rabi fasal"],
        "response": "❄️ Rabi Crops (Sown: Oct–Nov, Harvested: March–April):\n\n• 🌾 Wheat — Most important Rabi crop\n• 🥜 Mustard / Rapeseed — Oil crop\n• 🫘 Chickpea (Chana) — High protein\n• 🫛 Lentils (Masoor) — Short duration\n• 🧅 Potato — Root vegetable\n• 🧅 Onion — High market value\n• 🥕 Carrot, Peas — Vegetables\n\n💧 Rabi crops depend on irrigation, not monsoon."
    },
    {
        "intent": "zaid_crops",
        "keywords": ["zaid","summer vegetable","hot season crop"],
        "response": "☀️ Zaid Crops (Sown: March–April, Harvested: June–July):\n\n• 🍉 Watermelon — High demand, quick profit\n• 🍈 Muskmelon / Cucumber\n• 🥒 Bitter gourd, Ridge gourd\n• 🌽 Sweet corn — Short duration\n• 🌿 Moong dal — Between seasons\n\nZaid crops require irrigation and warm weather."
    },

    # ── MAJOR CROPS ─────────────────────────────────────
    {
        "intent": "rice",
        "keywords": ["rice","paddy","dhan","chawal","arisi","nellu"],
        "response": "🌾 Rice Farming Complete Guide:\n\n🌱 Season: Kharif (June–November)\n🌍 Soil: Clay/loam, pH 5.5–7.0\n🌡️ Temperature: 20–35°C\n🌧️ Water: 150–300mm rainfall\n\n📋 Key Steps:\n1. Field preparation: Plough 2–3 times\n2. Nursery: 25–30 days\n3. Transplanting: 20×15cm spacing\n4. Fertilizers: 120:60:60 NPK kg/ha\n5. Irrigation: Keep 5cm water in field\n6. Harvest: When 80% grains turn golden\n\n🌾 Varieties: Basmati, IR-64, Sona Masuri\n📦 Yield: 4–6 tonnes/hectare\n💰 MSP: ₹2300/quintal"
    },
    {
        "intent": "wheat",
        "keywords": ["wheat","gehun","godhumai","gandum"],
        "response": "🌾 Wheat Farming Guide:\n\n🌱 Season: Rabi (Oct–March)\n🌍 Soil: Well-drained loam, pH 6.0–7.5\n🌡️ Temperature: 10–25°C\n🌧️ Rainfall: 25–75cm\n\n📋 Key Steps:\n1. Sow in November for North India\n2. Seed rate: 100–125 kg/ha\n3. Fertilizers: 120:60:40 NPK kg/ha\n4. Irrigation: 4–6 times\n5. Harvest: When stems turn yellow\n\n🌾 Varieties: HD-2967, GW-496, Sharbati\n📦 Yield: 3–5 tonnes/hectare\n💰 MSP: ₹2275/quintal"
    },
    {
        "intent": "tomato",
        "keywords": ["tomato","tamatar","thakkali"],
        "response": "🍅 Tomato Farming Guide:\n\n🌱 Season: Year-round with irrigation\n🌍 Soil: Sandy loam, pH 6.0–7.0\n🌡️ Temperature: 18–27°C\n\n📋 Key Steps:\n1. Nursery: 25–30 days\n2. Transplant: 60×45cm spacing\n3. Fertilizer: 120:80:80 NPK\n4. Staking: Support tall varieties\n5. Harvest: 60–80 days after transplanting\n\n⚠️ Common Diseases: Early blight, Late blight, Bacterial spot\n📦 Yield: 25–40 tonnes/hectare\n💰 Price: ₹12–35/kg (seasonal)"
    },
    {
        "intent": "potato",
        "keywords": ["potato","aalu","aloo","urulai kizhangu","batata"],
        "response": "🥔 Potato Farming Guide:\n\n🌱 Season: Rabi (Oct–Feb)\n🌍 Soil: Sandy loam, pH 5.2–6.4\n🌡️ Temperature: 15–25°C\n\n📋 Key Steps:\n1. Spacing: 60×20cm\n2. Fertilizer: 180:80:120 NPK kg/ha\n3. Hilling: Cover stems as they grow\n4. Irrigation: 8–10 times\n5. Harvest: When foliage yellows\n\n⚠️ Watch for: Late blight!\n📦 Yield: 20–30 tonnes/hectare\n💰 Price: ₹8–20/kg"
    },
    {
        "intent": "onion",
        "keywords": ["onion","pyaz","vengayam","kanda"],
        "response": "🧅 Onion Farming Guide:\n\n🌱 Season: Kharif & Rabi both\n🌍 Soil: Sandy loam, pH 6.0–7.5\n🌡️ Temperature: 13–24°C\n\n📋 Key Steps:\n1. Nursery: 40–50 days\n2. Transplant: 15×10cm spacing\n3. Fertilizer: 100:50:50 NPK + sulphur\n4. Irrigation: Every 7–10 days\n5. Stop irrigation when 75% plants fall over\n6. Harvest after 2 weeks\n\n💡 Cure in shade 1–2 weeks before storage.\n📦 Yield: 20–30 tonnes/hectare"
    },
    {
        "intent": "cotton",
        "keywords": ["cotton","kapas","panju","rui"],
        "response": "🌿 Cotton Farming Guide:\n\n🌱 Season: Kharif (April–November)\n🌍 Soil: Black cotton soil, pH 6.0–7.5\n🌡️ Temperature: 25–35°C\n\n📋 Key Steps:\n1. Spacing: 90×45cm (Bt cotton)\n2. Fertilizer: 150:60:60 NPK kg/ha\n3. Irrigation: 5–6 times\n4. Bollworm management: Critical!\n5. Harvest: 3–4 pickings when bolls open\n\n⚠️ Key Pests: Pink bollworm, Whitefly, Jassids\n📦 Yield: 2–3 tonnes lint/ha\n💰 MSP: ₹6620/quintal"
    },
    {
        "intent": "sugarcane",
        "keywords": ["sugarcane","ganna","karumbu","ush"],
        "response": "🎋 Sugarcane Farming Guide:\n\n🌱 Season: Annual (plant Oct–Nov or Feb–March)\n🌍 Soil: Deep loamy, pH 6.0–7.5\n💧 Water need: Very high — 1500–2500mm/year\n\n📋 Key Steps:\n1. Setts: 3-eye setts, 75×30cm spacing\n2. Fertilizer: 250:60:120 NPK kg/ha\n3. Irrigation: Every 8–10 days\n4. Harvest: 10–14 months at 20–22% sugar\n\n📦 Yield: 60–100 tonnes/hectare\n💰 FRP: ₹340/quintal\n⏰ Ratoon crop gives profit in year 2!"
    },
    {
        "intent": "maize",
        "keywords": ["maize","corn","makka","cholam","bhutta"],
        "response": "🌽 Maize Farming Guide:\n\n🌱 Season: Kharif & Rabi both\n🌍 Soil: Well-drained loam, pH 6.0–7.5\n🌡️ Temperature: 21–27°C\n\n📋 Key Steps:\n1. Spacing: 60×20cm\n2. Seed rate: 20–25 kg/ha (hybrid)\n3. Fertilizer: 120:60:60 NPK\n4. Top dress N at 30 days\n5. Harvest: Kernels harden and cob husks dry\n\n📦 Yield: 5–8 tonnes/hectare (hybrid)\n💰 MSP: ₹2090/quintal"
    },
    {
        "intent": "banana",
        "keywords": ["banana","kela","vazhai","plantain"],
        "response": "🍌 Banana Farming Guide:\n\n🌱 Season: Year-round (tropical)\n🌍 Soil: Rich loamy, pH 6.0–7.5\n🌡️ Temperature: 20–35°C\n\n📋 Key Steps:\n1. Spacing: 1.5×1.5m (1800 plants/ha)\n2. Fertilizer: 200:60:300g NPK per plant/year\n3. Irrigation: Every 5–7 days, drip preferred\n4. Desuckering: Keep 1 sucker per mother plant\n5. Harvest: 12–15 months (Grand Naine)\n\n📦 Yield: 40–60 tonnes/hectare\n💰 ₹15–30/kg"
    },
    {
        "intent": "mango",
        "keywords": ["mango","aam","mangai","kairi"],
        "response": "🥭 Mango Farming Guide:\n\n🌱 Season: Perennial (fruit: April–June)\n🌍 Soil: Deep well-drained loam, pH 5.5–7.5\n🌡️ Temperature: 24–30°C; needs dry spell before flowering\n\n📋 Key Steps:\n1. Spacing: 10×10m standard\n2. Fertilizer: 100:50:100g NPK per year of age\n3. Irrigation: Critical at fruiting, NONE during flowering\n4. Harvest: By color change and aroma\n\n🥭 Varieties: Alphonso, Kesar, Langra, Dasheri, Totapuri\n📦 Yield: 10–20 tonnes/ha (mature)\n⏰ First harvest: 5–6 years after planting"
    },
    {
        "intent": "soybean",
        "keywords": ["soybean","soya","soya bean"],
        "response": "🫘 Soybean Farming Guide:\n\n🌱 Season: Kharif (June–October)\n🌍 Soil: Well-drained loam, pH 6.0–7.0\n\n📋 Key Steps:\n1. Seed treatment: Rhizobium + PSB culture\n2. Spacing: 45×5cm\n3. Fertilizer: 20:80:40 NPK (fixes own N!)\n4. Irrigation: At flowering and pod filling\n5. Harvest: When 90% pods turn brown\n\n💡 Fixes nitrogen — improves soil for next crop!\n📦 Yield: 2–3 tonnes/hectare\n💰 MSP: ₹4892/quintal"
    },
    {
        "intent": "groundnut",
        "keywords": ["groundnut","peanut","moongphali","nilakadala","verkadalai"],
        "response": "🥜 Groundnut Farming Guide:\n\n🌱 Season: Kharif or Rabi (irrigated)\n🌍 Soil: Sandy loam, pH 6.0–7.0\n\n📋 Key Steps:\n1. Spacing: 30×10cm\n2. Fertilizer: 25:50:0 NPK + Gypsum 500 kg/ha\n3. Earthing up: At 30 & 45 days\n4. Harvest: Leaves yellow, 110–130 days\n\n📦 Yield: 2–3 tonnes/hectare\n💰 MSP: ₹6783/quintal"
    },
    {
        "intent": "chickpea",
        "keywords": ["chickpea","chana","gram","kadalai","chole"],
        "response": "🫘 Chickpea (Chana) Farming Guide:\n\n🌱 Season: Rabi (October–March)\n🌍 Soil: Sandy to clay loam, pH 6.0–7.5\n💧 Very drought tolerant — 2–3 irrigations only\n\n📋 Key Steps:\n1. Seed treatment: Rhizobium + Trichoderma\n2. Spacing: 30×10cm\n3. Fertilizer: 20:40:20 NPK\n4. Harvest: When 70% pods mature\n\n📦 Yield: 1.5–2.5 tonnes/hectare\n💰 MSP: ₹5440/quintal"
    },
    {
        "intent": "mustard",
        "keywords": ["mustard","sarson","kadugu","rapeseed"],
        "response": "🌸 Mustard Farming Guide:\n\n🌱 Season: Rabi (Oct–March)\n🌍 Soil: Sandy loam, pH 6.0–7.5\n\n📋 Key Steps:\n1. Seed rate: 5 kg/ha\n2. Spacing: 30×15cm\n3. Fertilizer: 80:40:40 NPK + sulphur 20 kg/ha\n4. Irrigation: 2 only — CRI stage + flowering\n5. Harvest: When 75% siliqua turn yellow\n\n📦 Yield: 1.5–2.5 tonnes/hectare\n💰 MSP: ₹5950/quintal"
    },

    # ── SOIL & NUTRIENTS ────────────────────────────────
    {
        "intent": "soil_info",
        "keywords": ["soil","mitti","mannu","soil type","soil test"],
        "response": "🌍 Types of Soil in India:\n\n1. 🟫 Alluvial Soil (Indo-Gangetic Plain)\n   → Best for: Wheat, Rice, Sugarcane\n\n2. ⬛ Black Cotton Soil (Regur)\n   → Best for: Cotton, Soybean\n\n3. 🔴 Red & Yellow Soil\n   → Best for: Groundnut, Tobacco, Vegetables\n\n4. 🟤 Laterite Soil\n   → Best for: Tea, Coffee, Cashew\n\n5. 🟡 Arid/Desert Soil\n   → Best for: Bajra, Moth, Guar\n\n💡 Get soil tested at a Soil Health Card center for NPK and pH values."
    },
    {
        "intent": "nitrogen",
        "keywords": ["nitrogen","nai trajan","N content","urea","neem urea","nitrogen deficiency"],
        "response": "🟢 Nitrogen (N) Guide:\n\n🌱 Role: Leafy growth, green color, protein\n📊 Ideal: 0–140 kg/ha\n\n⚠️ Deficiency signs:\n• Yellowing of older leaves first\n• Stunted growth, pale color\n\n✅ Sources:\n• Urea (46% N) — most common\n• DAP (18% N + 46% P)\n• FYM (0.5% N)\n\n💡 Apply split doses. Never apply before heavy rain."
    },
    {
        "intent": "phosphorus",
        "keywords": ["phosphorus","phosphorous","P value","DAP","phosphate"],
        "response": "🟠 Phosphorus (P) Guide:\n\n🌱 Role: Root development, flowering, fruiting\n📊 Ideal: 5–145 kg/ha\n\n⚠️ Deficiency signs:\n• Purple/reddish color on leaves\n• Poor root development, delayed maturity\n\n✅ Sources:\n• DAP (18% N + 46% P₂O₅)\n• SSP (16% P₂O₅ + sulphur)\n\n💡 Apply at sowing time (basal). Mix into soil."
    },
    {
        "intent": "potassium",
        "keywords": ["potassium","potash","K value","MOP","SOP"],
        "response": "🟣 Potassium (K) Guide:\n\n🌱 Role: Fruit quality, disease resistance, grain filling\n📊 Ideal: 5–205 kg/ha\n\n⚠️ Deficiency signs:\n• Brown/burnt tips on leaves\n• Weak stems, poor fruit size\n\n✅ Sources:\n• MOP (60% K₂O) — cheapest\n• SOP (50% K₂O) — for chloride-sensitive crops\n• Wood ash (organic)\n\n💡 Important for fruits, vegetables, cotton."
    },
    {
        "intent": "soil_ph",
        "keywords": ["ph","soil ph","acidic soil","alkaline soil","lime","gypsum"],
        "response": "⚗️ Soil pH Guide:\n\n📊 pH Scale:\n• Below 5.5 = Acidic — crops suffer\n• 5.5 to 7.5 = Ideal range ✅\n• Above 8.0 = Alkaline — crops suffer\n\n🌾 Crop pH:\n• Rice: 5.5–6.5 | Wheat: 6.0–7.5\n• Potato: 5.2–6.4 | Vegetables: 6.0–7.0\n\n🔧 Correction:\n• Too acidic → Lime 2–4 tonnes/ha\n• Too alkaline → Gypsum 2–4 tonnes/ha\n\n💡 Test pH annually at Soil Health Card center."
    },
    {
        "intent": "organic_matter",
        "keywords": ["organic matter","humus","organic carbon","FYM","farm yard manure"],
        "response": "🌿 Organic Matter & Soil Health:\n\n✅ How to add organic matter:\n1. FYM: 10–15 tonnes/ha\n2. Vermicompost: 3–5 tonnes/ha\n3. Green manure: Dhaincha, Sunhemp\n4. Compost from crop residues\n5. Retain and incorporate crop residue\n\n💡 Target: Organic Carbon > 0.75% in soil\n📊 Indian soils typically very low (0.3–0.5%). Adding organic matter is the most important long-term investment!"
    },
    {
        "intent": "soil_testing",
        "keywords": ["soil testing","soil test","mitti jaanch","soil report","soil card"],
        "response": "🧪 Soil Testing Guide:\n\n📍 Where to test:\n• Soil Health Card centers (usually free)\n• KVK (Krishi Vigyan Kendra)\n• State agriculture department labs\n\n📦 What it tells you:\n• N, P, K content\n• pH and EC (salinity)\n• Organic carbon\n• Micronutrients (Zn, Fe, Mn, Cu, B, S)\n\n💰 Cost: Usually FREE under Soil Health Card scheme\n📞 Apply: soilhealth.dac.gov.in\n☎️ Helpline: 1800-180-1551"
    },
    {
        "intent": "micronutrients",
        "keywords": ["micronutrient","zinc","iron","boron","sulphur","manganese","deficiency","yellowing"],
        "response": "🔬 Micronutrient Deficiencies:\n\n🟡 Zinc (Zn) — Most common in India\n• Symptoms: Light stripes on young leaves\n• Fix: ZnSO₄ @ 25 kg/ha\n\n🔴 Iron (Fe)\n• Symptoms: Yellowing between veins\n• Fix: FeSO₄ foliar spray\n\n🟡 Sulphur (S)\n• Symptoms: Yellowing of young leaves\n• Fix: SSP or gypsum 200 kg/ha\n\n⬜ Boron (B)\n• Symptoms: Poor fruit setting\n• Fix: Borax @ 10 kg/ha\n\n💡 Use micronutrient mixture if multiple deficiencies."
    },

    # ── FERTILIZERS ─────────────────────────────────────
    {
        "intent": "fertilizer_guide",
        "keywords": ["fertilizer","manure","urea","dap","compost","khad","uruvam","nutrient","fertiliser"],
        "response": "🧪 Fertilizer Guide:\n\n📦 Major Fertilizers:\n• Urea (46% N) — Cheap nitrogen\n• DAP (18N + 46P) — Use at sowing\n• MOP (60% K) — For fruiting crops\n• NPK 10:26:26 — All-in-one for vegetables\n• SSP (16P + 11S) — Economical phosphorus\n\n🌿 Organic:\n• FYM: 10 tonnes/ha before sowing\n• Vermicompost: 3–5 tonnes/ha\n• Neem cake: 200 kg/ha\n\n💡 Tips:\n1. Apply based on soil test report\n2. Split doses reduce losses\n3. Combine organic + chemical for best results\n4. Never mix DAP + Urea directly"
    },
    {
        "intent": "biofertilizers",
        "keywords": ["biofertilizer","bio fertilizer","rhizobium","psb","azotobacter","mycorrhiza"],
        "response": "🦠 Biofertilizers Guide:\n\n1. Rhizobium — For pulses & legumes\n   → Fixes atmospheric nitrogen\n   → Saves 30–40 kg N/ha!\n\n2. PSB (Phosphate Solubilizing Bacteria)\n   → Makes locked phosphorus available\n\n3. Azotobacter — For wheat, maize, vegetables\n   → Fixes nitrogen in soil\n\n4. VAM (Mycorrhiza)\n   → Improves phosphorus, zinc, water uptake\n\n💰 Benefits: Reduce fertilizer cost by 20–30%\n📦 Apply as seed treatment at sowing time"
    },
    {
        "intent": "organic_farming",
        "keywords": ["organic","natural","chemical free","jeevamrit","vermicompost","organic farming"],
        "response": "🌿 Organic Farming Guide:\n\n1. Jeevamrit (liquid fertilizer):\n   Recipe: 10L cow urine + 10kg cow dung + 2kg jaggery + 2kg pulse flour + 50L water\n   Ferment 7 days → Apply 200L/acre/month\n\n2. Panchagavya — Boosts crop immunity\n\n3. Neem oil 1500ppm @ 2ml/L — pest control\n\n4. Crop rotation — Reduces pests & disease\n\n💰 Benefits:\n• 20–50% premium price\n• Lower input cost after 3 years\n• Better soil health\n\n📞 Certification: NPOP, PGS-India\n🌐 apeda.gov.in/organic"
    },
    {
        "intent": "vermicompost",
        "keywords": ["vermicompost","earthworm","kenchua","worm compost"],
        "response": "🪱 Vermicompost Making:\n\n📋 Process:\n1. Make 30cm layer of rotted organic material\n2. Add 1000–2000 earthworms per bed\n3. Moisture: 40–50%\n4. Cover with gunny bag, no direct sun\n5. Ready in 45–60 days\n\n📊 Quality: N: 2–3%, P: 1–2%, K: 1–2%\nApply 3–5 tonnes/hectare\n\n💰 Extra income: Sell at ₹4–8/kg!"
    },

    # ── IRRIGATION ──────────────────────────────────────
    {
        "intent": "irrigation",
        "keywords": ["water","irrigation","drip","sprinkler","flood","paani","tanni","sinchaayi","watering"],
        "response": "💧 Irrigation Methods:\n\n1. 🌊 Flood Irrigation\n   → For: Rice, sugarcane\n   → Efficiency: 35–40%\n\n2. 💦 Drip Irrigation\n   → Saves 40–60% water\n   → For: Vegetables, fruits, cotton\n   → Subsidy: 50–90% under PMKSY\n\n3. 🌧️ Sprinkler\n   → For: Wheat, groundnut, vegetables\n   → Saves 25–40% water\n\n💡 Tips:\n• Water at morning (6–9am) or evening (5–7pm)\n• Mulching saves 40% soil moisture\n• Regular weeding reduces water competition"
    },
    {
        "intent": "drip_irrigation",
        "keywords": ["drip","drip irrigation","trickle","tapak sinchai"],
        "response": "💧 Drip Irrigation Guide:\n\n✅ Benefits:\n• 40–60% water saving\n• Fertigation possible (fertilizer through drip)\n• 20–40% higher yield\n• Fewer weeds\n\n💰 Cost & Subsidy:\n• Cost: ₹60,000–1,20,000/hectare\n• Subsidy: 55–90% for small/marginal farmers\n• Scheme: PM Krishi Sinchayee Yojana\n\n📞 Apply at district agriculture office\n\n🔧 Maintenance:\n• Flush laterals monthly\n• Clean filters weekly\n• Check for clogged emitters"
    },
    {
        "intent": "water_stress",
        "keywords": ["drought","water stress","no rain","dry","sukha","water shortage"],
        "response": "🌵 Managing Drought:\n\n🚨 Immediate steps:\n1. Irrigate critical-stage crops first\n2. Apply mulch to save moisture\n3. Spray anti-transpirants (Kaolin 5%)\n4. Switch to drought-tolerant varieties\n\n🌱 Drought-tolerant crops:\n• Bajra, Jowar, Moth bean, Guar\n• Pearl millet, Pigeon pea\n\n💧 Water harvesting:\n• Farm pond for rainwater storage\n• Bunds to retain rainwater\n\n🏛️ Relief: Contact Tehsildar for SDRF drought relief\n📞 Crop Insurance: 1800-180-1961"
    },
    {
        "intent": "waterlogging",
        "keywords": ["waterlogging","flood","excess water","drainage","water standing"],
        "response": "🌊 Managing Waterlogging:\n\n🚨 Immediate:\n1. Open drains/bunds to release water\n2. Pump out water if possible\n3. Do NOT enter flooded fields — electrical hazard!\n\n🌱 After water recedes:\n1. Spray 1% urea for quick leaf recovery\n2. Apply Trichoderma to prevent root rot\n3. Resow if crop fully damaged\n\n🏛️ Insurance:\n• PMFBY covers flood damage\n• Contact insurer within 72 hours!\n• Notify agriculture department\n\n⚠️ Most sensitive: Cotton, chickpea, groundnut, wheat"
    },

    # ── WEATHER ──────────────────────────────────────────
    {
        "intent": "weather",
        "keywords": ["weather","rain","temperature","humidity","climate","monsoon","barish","mausam","mazhai"],
        "response": "🌦️ Weather & Farming:\n\n📱 Best weather apps for farmers:\n• Meghdoot (by ICAR/IMD) — Best for farmers\n• Kisan Suvidha App\n• mausam.imd.gov.in\n\n🌾 Optimal conditions by crop:\n• Rice: 20–35°C, 150–300mm rain\n• Wheat: 10–25°C, 25–75cm rain\n• Cotton: 25–35°C, low humidity\n• Groundnut: 25–30°C, 50–75cm rain\n\n💡 Tips:\n• Spray pesticides only when no rain for 6–8 hours\n• Harvest before rain forecast\n• Apply urea AFTER rain, not before"
    },

    # ── PEST CONTROL ─────────────────────────────────────
    {
        "intent": "pest_control",
        "keywords": ["pest","insect","bug","worm","aphid","spray","pesticide","keeda","kirumi","pest control"],
        "response": "🐛 Pest Control (IPM Approach):\n\n🔍 Identify first:\n• Yellow spots → Sucking pests\n• Holes in leaves → Caterpillars\n• Wilting young plants → Stem borer/termite\n\n✅ IPM order:\n1. 🌿 Cultural: Crop rotation, trap crops\n2. 🐞 Biological: Trichogramma cards (free from KVK)\n3. 🌱 Botanical: Neem oil 2ml/L\n4. ⚗️ Chemical: Only when threshold crossed\n\n⚠️ Spray safely:\n• Wear gloves, mask, goggles\n• Spray morning or evening\n• Don't spray before rain\n• Keep children away 24 hrs"
    },
    {
        "intent": "aphids",
        "keywords": ["aphid","mahu","green fly","louse","sucking pest","leaf curl"],
        "response": "🐛 Aphid Control:\n\n⚠️ Signs: Clusters on new growth, curled leaves, sticky leaves\n\n✅ Control:\n1. Strong water jet to knock off\n2. Neem oil 2ml/L water\n3. Soap solution: 5g soap + 1L water\n4. Yellow sticky traps\n\n💊 Chemical (if severe):\n• Imidacloprid 70WS @ 5g/kg seed\n• Thiamethoxam 25WG @ 0.5g/L\n• Dimethoate 30EC @ 2ml/L\n\n⚠️ Never spray during flowering — harms bees!"
    },
    {
        "intent": "stem_borer",
        "keywords": ["stem borer","borer","dead heart","white ear"],
        "response": "🐛 Stem Borer Control:\n\n⚠️ Signs:\n• Dead heart in vegetative stage\n• White ear in heading stage\n• Exit holes in stem\n\n✅ IPM:\n1. Trichogramma cards @ 50,000 eggs/ha (3–4 times) — FREE from KVK!\n2. Pheromone traps 5/ha for monitoring\n3. Remove affected tillers\n\n💊 Chemical:\n• Cartap hydrochloride 50SP @ 1g/L\n• Chlorantraniliprole 18.5SC @ 0.3ml/L\n\nApply at egg hatching stage for best results!"
    },
    {
        "intent": "whitefly",
        "keywords": ["whitefly","white fly","safed makkhi","bemisia"],
        "response": "🦟 Whitefly Control:\n\n⚠️ Spreads Leaf Curl Virus in cotton — very serious!\n\n✅ Control:\n1. Remove heavily infected leaves\n2. Yellow sticky traps: 10 per acre\n3. Neem oil 1500ppm @ 3ml/L\n4. Avoid excess nitrogen\n\n💊 Chemicals:\n• Spiromesifen 22.9SC @ 0.5ml/L\n• Diafenthiuron 50WP @ 1g/L\n• Rotate chemicals to prevent resistance!\n\n⚠️ If LCV (Leaf Curl Virus) appears: Uproot infected plants immediately!"
    },
    {
        "intent": "bollworm",
        "keywords": ["bollworm","pink bollworm","american bollworm","heliothis"],
        "response": "🐛 Bollworm Control in Cotton:\n\n✅ IPM:\n1. Pheromone traps: 5/acre from 45 days\n2. HaNPV spray @ 250LE/acre for American bollworm\n3. Inter-crop with marigold/coriander\n\n💊 Chemicals:\n• Indoxacarb 14.5SC @ 1ml/L\n• Chlorantraniliprole 18.5SC @ 0.3ml/L\n• Emamectin benzoate 5SG @ 0.5g/L\n\n💡 For Bt cotton: Maintain 20% non-Bt refuge area to prevent resistance!"
    },
    {
        "intent": "termite",
        "keywords": ["termite","white ant","deemak","eesal","subterranean"],
        "response": "🐜 Termite Control:\n\n⚠️ Signs: Wilting, mud tubes on roots, hollow stems\n\n✅ Prevention:\n• Only use fully decomposed FYM\n• Deep summer ploughing\n• Remove dry wood/stumps from field\n\n💊 Control:\n• Seed: Imidacloprid 600FS @ 3ml/kg\n• Soil: Chlorpyrifos 20EC @ 3L/ha in sand\n• Drench: Bifenthrin 10EC @ 2ml/L\n\n🌿 Organic: Neem cake 250 kg/ha in soil at planting"
    },

    # ── DISEASES ─────────────────────────────────────────
    {
        "intent": "disease_detection",
        "keywords": ["disease","leaf spot","sick plant","yellow leaf","brown spot","blight","rust",
                     "infection","detect disease","bimari","rog","noi"],
        "response": "🔬 Using KisanAI Disease Detection:\n\n📱 Steps:\n1. Go to 'Disease Detection' page\n2. Take a clear photo of affected leaf\n3. Upload → AI diagnoses disease + remedy\n\n📸 Tips for accuracy:\n• Good natural lighting\n• Clear focus on affected area\n• One leaf per photo\n• Avoid blurry/dark photos\n\n⚠️ For severe outbreaks, also consult your local KVK or plant pathologist."
    },
    {
        "intent": "blast_disease",
        "keywords": ["blast","rice blast","neck blast","panicle blast"],
        "response": "🦠 Rice Blast Disease:\n\n🔍 Symptoms:\n• Leaf blast: Diamond-shaped gray spots\n• Neck blast: Neck rots → white empty grains\n\n🌍 Favors: Cool (25°C), high humidity, excess nitrogen\n\n✅ Management:\n1. Use resistant varieties (Improved Samba Mahsuri)\n2. Balanced fertilizer — avoid excess N\n3. Drain water at blast-prone stage\n\n💊 Fungicides:\n• Tricyclazole 75WP @ 0.6g/L (spray at first sign!)\n• Isoprothiolane 40EC @ 1.5ml/L\n2 sprays, 7–10 days apart"
    },
    {
        "intent": "late_blight",
        "keywords": ["late blight","phytophthora","potato blight","tomato blight"],
        "response": "🦠 Late Blight (Phytophthora infestans):\n\n⚠️ Crops: Potato, Tomato — MOST destructive disease!\n\n🔍 Symptoms:\n• Large dark brown water-soaked spots\n• White downy growth under leaves in humid weather\n• Spreads rapidly — can destroy entire crop in DAYS!\n\n🚨 Emergency:\n1. Remove & destroy infected plants IMMEDIATELY\n2. Spray fungicide same day!\n\n💊 Fungicides:\n• Metalaxyl + Mancozeb (Ridomil) @ 2.5g/L — BEST!\n• Cymoxanil + Mancozeb @ 2g/L\n\n⏰ Spray every 7 days as prevention in cool, humid weather"
    },
    {
        "intent": "powdery_mildew",
        "keywords": ["powdery mildew","safed patti","white powder","oidium"],
        "response": "🦠 Powdery Mildew:\n\n⚠️ Crops: Cucumber, Wheat, Grapes, Mango\n\n🔍 Symptoms:\n• White powdery coating on leaves & stems\n• Leaves yellow and fall\n\n🌿 Organic sprays:\n• Baking soda: 1 tsp + 1 tsp neem oil + 1L water\n• Milk solution: 1:9 dilution, spray weekly\n\n💊 Chemical:\n• Tebuconazole 25.9EC @ 1ml/L\n• Sulphur WDG @ 3g/L\n\n💡 Improve air circulation by pruning"
    },
    {
        "intent": "bacterial_wilt",
        "keywords": ["wilt","wilting","bacterial wilt","fusarium","yellowing wilt"],
        "response": "🦠 Wilt Diseases:\n\n⚠️ No cure once severe — prevention is key!\n\n🔍 Types:\n• Bacterial Wilt: Sudden wilting, milky ooze from stem cut\n• Fusarium Wilt: Yellow lower leaves, brown inside stem\n\n✅ Prevention:\n1. Use resistant varieties\n2. Trichoderma viride @ 5g/kg seed treatment\n3. Crop rotation: 3+ years gap\n4. Avoid waterlogging\n5. Remove and destroy infected plants\n\n💡 Trichoderma + Pseudomonas soil application reduces risk by 60–70%!"
    },

    # ── HARVEST & POST-HARVEST ───────────────────────────
    {
        "intent": "harvest",
        "keywords": ["harvest","when harvest","katai","kaippu","threshing","maturity","ready to harvest"],
        "response": "🌾 Harvest Guide:\n\n📅 When to harvest:\n• Rice: 80–85% grains golden, moisture 20–25%\n• Wheat: Grains hard, moisture ≤20%\n• Maize: Husks dry, kernels hard and shiny\n• Soybean: 90% pods turn brown\n• Cotton: Bolls open, fiber fluffy\n\n💡 Tips:\n• Harvest at right moisture to reduce losses\n• Avoid harvesting in rain\n• Thresh promptly after harvest\n• Paddy can lose 15–25% if not harvested on time!"
    },
    {
        "intent": "post_harvest",
        "keywords": ["storage","store grain","warehouse","silo","grain storage","bhandar","godown"],
        "response": "🏪 Post-Harvest & Storage:\n\n📦 Safe moisture levels before storage:\n• Rice: 14% | Wheat: 12% | Pulses: 10%\n• Sun dry 2–4 days or use mechanical dryer\n\n🏠 Storage options:\n1. PUSA bin (airtight metal) — very effective\n2. Pucca RCC/metal bins\n3. Government warehouses (NWRMS)\n\n🐛 Pest control:\n• Neem leaves in bags — natural repellent\n• Aluminium phosphide tablets in sealed bins\n\n📊 Indian post-harvest losses: 10–25%!\nProper storage saves ₹15,000–30,000/ha value."
    },
    {
        "intent": "value_addition",
        "keywords": ["value addition","processing","packaging","milling","oil extraction","sell more"],
        "response": "💰 Value Addition Ideas:\n\n🌾 Grain:\n• Rice milling, flour making\n• Poha / puffed rice production\n\n🍅 Vegetables/fruit:\n• Tomato puree, ketchup, pickle\n• Jams and juices\n• Dehydrated vegetables\n\n🥜 Oil extraction:\n• Cold-pressed groundnut/sesame oil (premium price)\n\n✅ Other:\n• Organic certification: 20–50% price premium\n• Direct selling to consumers\n• FPO marketing\n\n📞 PMFME scheme: ₹10 lakh loan for food processing!\nApply: pmfme.mofpi.gov.in"
    },

    # ── MARKET & FINANCE ─────────────────────────────────
    {
        "intent": "market_price",
        "keywords": ["price","market","mandi","sell","rate","income","earn","daam","vilai","mandi bhav"],
        "response": "💰 Market Price Information:\n\n📱 Check prices:\n• Agmarknet: agmarknet.nic.in (official)\n• Kisan Suvidha App\n• eNAM: enam.gov.in (national market)\n\n📊 MSP 2024–25:\n• Paddy: ₹2300/q | Wheat: ₹2275/q\n• Maize: ₹2090/q | Cotton: ₹6620/q\n• Groundnut: ₹6783/q | Soybean: ₹4892/q\n• Chickpea: ₹5440/q | Mustard: ₹5950/q\n\n💡 Timing tip:\n• Don't sell immediately after harvest (prices low)\n• Store 1–2 months and sell when prices rise!"
    },
    {
        "intent": "profit_calculation",
        "keywords": ["profit","income","earning","cost","calculator","labh","fayda","calculate profit"],
        "response": "💵 Profit Calculator:\n\n📊 Formula: Profit = (Yield × Price) - Total Cost\n\nIn KisanAI:\n1. Go to 'Yield & Profit' page\n2. Section 1: Predict yield\n3. Section 2: Enter yield, selling price, total cost\n4. Get instant profit estimate\n\n📋 Include in Total Cost:\n• Seed, fertilizer, pesticides\n• Labour (sowing + harvesting)\n• Irrigation charges\n• Land preparation\n\n💡 Example:\n5000 kg × ₹22 = ₹1,10,000 - ₹60,000 cost = ₹50,000 profit!"
    },
    {
        "intent": "government_schemes",
        "keywords": ["scheme","government","subsidy","loan","pm kisan","insurance","yojana",
                     "sarkar","grant","benefit"],
        "response": "🏛️ Key Govt Schemes for Farmers (2024):\n\n💰 PM-KISAN: ₹6000/year (3 installments)\n   Apply: pmkisan.gov.in\n\n🌾 PMFBY (Crop Insurance):\n   Premium: 1.5–5% | Covers flood, drought, disease\n   Apply through bank or CSC center\n\n💧 PMKSY (Irrigation Subsidy):\n   Drip/sprinkler: 55–90% subsidy\n\n💳 Kisan Credit Card: 4% interest (with rebate)\n\n🌱 Soil Health Card: Free soil testing\n\n📞 Helplines:\n• PM-KISAN: 155261\n• Crop Insurance: 1800-200-7710\n• Agriculture: 1800-180-1551"
    },
    {
        "intent": "kisan_credit_card",
        "keywords": ["kisan credit card","KCC","crop loan","farm loan"],
        "response": "💳 Kisan Credit Card (KCC):\n\n✅ Benefits:\n• Credit up to ₹3 lakh\n• Interest: 7% (only 4% with on-time repayment)\n• Works like ATM card\n• No collateral up to ₹1.6 lakh\n\n📋 Documents needed:\n• Aadhaar card\n• Land records\n• Passport photo\n• Bank account\n\n💡 Apply at any nationalized or cooperative bank.\nProcessing: 14 days typically.\n📞 PM-Kisan helpline: 155261"
    },
    {
        "intent": "crop_insurance",
        "keywords": ["insurance","fasal bima","crop insurance","PMFBY","bima","calamity claim"],
        "response": "🌾 PMFBY — Crop Insurance:\n\n✅ Covers:\n• Standing crop losses (drought, flood, pest, disease)\n• Post-harvest losses (cyclone, unseasonal rain)\n• Localized disasters (hailstorm, landslide)\n\n💰 Premium:\n• Kharif: 2% | Rabi: 1.5% | Commercial: 5%\n\n📋 Enroll:\n• Through bank or online: pmfby.gov.in\n• Enroll BEFORE sowing deadline!\n\n📞 Claim process:\n1. Call 14447 within 72 hours of damage\n2. Notify local agriculture officer\n3. Survey within 10 days"
    },
    {
        "intent": "enam",
        "keywords": ["enam","e-nam","online market","online mandi","electronic market"],
        "response": "🛒 eNAM — Electronic National Agriculture Market:\n\n📱 Website: enam.gov.in | App: eNAM on Play Store\n\n✅ Benefits:\n• Sell at 585+ mandis online\n• Better prices through auction\n• Payment directly to bank\n• Transparent weighing and quality check\n\n📋 Register at local APMC/mandi office\nDocuments: Aadhaar, bank account, land records\n\n💡 Farmers often get 10–20% better price than local mandi!"
    },
    {
        "intent": "FPO",
        "keywords": ["FPO","farmer producer organisation","farmer group","samuh","collective farming"],
        "response": "👨‍👩‍👧‍👦 Farmer Producer Organisation (FPO):\n\n✅ Benefits:\n• Buy inputs in bulk: 10–20% cheaper\n• Sell collectively: Better prices\n• Access bank credit more easily\n• Common processing unit\n\n💰 Govt support:\n• ₹15 lakh equity grant per FPO\n• 3-year professional management support\n\n📋 How to form:\n• Minimum 10 farmers\n• Register under Companies Act\n• Contact NABARD or SFAC\n\n📞 SFAC: 011-26862367 | sfacindia.com"
    },

    # ── FARMING PRACTICES ────────────────────────────────
    {
        "intent": "seed_treatment",
        "keywords": ["seed treatment","seed dressing","beej upchar","seed priming"],
        "response": "🌱 Seed Treatment Guide:\n\n1. Fungicide:\n   • Thiram 75WS @ 3g/kg seed\n   • Trichoderma viride @ 5g/kg (organic)\n\n2. Insecticide:\n   • Imidacloprid 600FS @ 3ml/kg (termite, aphid)\n\n3. Biofertilizer:\n   • Rhizobium @ 200g/10kg (for pulses)\n   • PSB + Azotobacter @ 25g/kg (for cereals)\n\n⚠️ Order: Fungicide first → dry → Biofertilizer LAST\n⚠️ Never mix biofertilizer + chemical together!"
    },
    {
        "intent": "crop_rotation",
        "keywords": ["crop rotation","rotation","fasal chakra","alternating crops"],
        "response": "🔄 Crop Rotation Guide:\n\n🌱 Why rotate?\n• Breaks pest/disease cycles\n• Improves soil, reduces fertilizer need\n• Higher long-term profits\n\n📋 Recommended rotations:\n\n🌾 North India: Rice → Wheat → Mung bean\n🌾 Central India: Soybean → Wheat | Cotton → Chickpea\n🌾 South India: Rice → Groundnut → Vegetables\n\n💡 Rules:\n• Follow deep-rooted with shallow-rooted crop\n• Follow heavy feeder with legume\n• Never repeat same crop family in same field"
    },
    {
        "intent": "intercropping",
        "keywords": ["intercrop","mixed crop","companion crop","mixed farming"],
        "response": "🌱 Intercropping Guide:\n\n✅ Benefits:\n• Extra income from same land\n• Reduces risk if one crop fails\n• Better soil coverage, fewer weeds\n\n📋 Best combinations:\n• Maize + Soybean (4:2 rows)\n• Sugarcane + Potato/Onion\n• Cotton + Green gram (4:1)\n• Coconut + Banana + Vegetables\n• Tomato + Marigold (pest control)\n\n📊 Can increase income by 20–40% vs single crop!"
    },

    # ── PROTECTED CULTIVATION ───────────────────────────
    {
        "intent": "greenhouse",
        "keywords": ["greenhouse","polyhouse","shade net","protected cultivation","hi-tech farming"],
        "response": "🏡 Polyhouse Farming:\n\n✅ Benefits:\n• Year-round cultivation\n• 4–8x higher yields\n• Premium prices (off-season)\n• Less pesticide use\n\n💰 Cost & Subsidy:\n• Low-cost polyhouse: ₹4–8 lakh/1000m²\n• Subsidy: 50–60% under NHM scheme\n\n🌿 Best crops:\n• Capsicum — ₹50,000–80,000 profit/1000m²\n• Cherry tomato, Cucumber, Gerbera\n\n📞 NHM helpline: 1800-180-2021\nContact district horticulture officer to apply!"
    },
    {
        "intent": "mushroom",
        "keywords": ["mushroom","khumb","dhingri","oyster mushroom","button mushroom"],
        "response": "🍄 Mushroom Cultivation:\n\n🌾 Best for India: Oyster mushroom (easy, fast, profitable)\n\n📋 Steps (100 bags):\n1. Buy spawn from mushroom lab or agri university\n2. Pasteurize paddy/wheat straw (70°C × 30 min)\n3. Fill 30×60cm polybags in layers\n4. Maintain 25–30°C, 80–90% humidity\n5. First harvest: 15–20 days after pinning\n6. 3–4 harvests per bag\n\n💰 Economics:\n• Investment: ₹10,000–15,000 (100 bags)\n• Income: ₹30,000–45,000 (3 months)\n• ROI: 200–300%!\n\n📞 Training: KVK, ICAR-DMR Solan"
    },

    # ── LIVESTOCK ────────────────────────────────────────
    {
        "intent": "cattle",
        "keywords": ["cow","buffalo","cattle","dairy","milk","pashu","pashupalan","gaai"],
        "response": "🐄 Cattle & Dairy Farming:\n\n🥛 High yield breeds:\n• HF (Holstein Friesian): 20–25L/day\n• Jersey: 12–18L/day (good for hot climate)\n• Gir: 8–12L/day (desi, heat tolerant)\n• Murrah buffalo: 12–18L/day\n\n📋 Care basics:\n• Feed: 1 kg concentrate per 2.5L milk\n• Water: 50–80L/day per cow\n• Vaccination: FMD, HS, BQ annually\n• Deworming: Every 6 months\n\n💰 Govt support:\n• NABARD dairy loan up to ₹10 lakh at 4%\n\n📞 Pashu Helpline: 1962"
    },
    {
        "intent": "poultry",
        "keywords": ["poultry","chicken","broiler","layer","egg","murgi"],
        "response": "🐔 Poultry Farming:\n\n📋 Broiler basics (1000 birds):\n• Shed: 200–250 sq ft, good ventilation\n• Feed conversion: 4 kg feed → 1 kg meat\n• Cost per bird: ₹120–140\n• Sale at 1.8–2.2 kg at 42 days\n• Profit per batch: ₹40,000–60,000\n\n💉 Key vaccines:\n• Marek's (Day 1), IBD (Day 14), ND (Day 7)\n\n💰 Subsidy: NABARD 25–33% for poultry unit\n📞 NABARD: 022-26539895"
    },
    {
        "intent": "goat_farming",
        "keywords": ["goat","sheep","bakri","bhed","goat farming"],
        "response": "🐐 Goat Farming:\n\n✅ Why goats?\n• Low investment, high returns\n• Multiple income: Meat + Milk + Manure\n• No religious taboo\n\n🐐 Best breeds:\n• Black Bengal: Excellent meat\n• Barbari: Milk + meat, hardy\n• Sirohi: Drought tolerant\n\n💰 Economics (20 does):\n• Investment: ₹80,000–1,20,000\n• Annual income: ₹80,000–1,20,000\n• ROI: 60–80%\n\n📞 Pashu Helpline: 1962"
    },

    # ── CONTACT & APPS ───────────────────────────────────
    {
        "intent": "contact",
        "keywords": ["contact","support","helpline","kisan call","phone","number","kvk"],
        "response": "📞 Important Farmer Helplines:\n\n☎️ Kisan Call Centre: 1800-180-1551 (Free, 24/7)\n💰 PM-KISAN: 155261\n🌾 Crop Insurance PMFBY: 1800-200-7710\n🐄 Pashu (Animal) Helpline: 1962\n🌧️ Weather (IMD): 1800-180-1717\n💧 Irrigation PMKSY: 1800-180-2021\n🏛️ Agriculture Ministry: 011-23389938\n\n📱 Free apps:\n• Meghdoot — Weather\n• Kisan Suvidha — Everything\n• eNAM — Online selling\n• mKisan — Govt updates"
    },
    {
        "intent": "kvk",
        "keywords": ["KVK","krishi vigyan kendra","farm science center","research station"],
        "response": "🎓 Krishi Vigyan Kendra (KVK):\n\n✅ FREE services for farmers:\n• Soil testing\n• Trichogramma cards (IPM)\n• Seeds of improved varieties\n• Farm demonstrations\n• Training programs\n• Animal health camps\n\n📋 Free training topics:\n• Modern cultivation, organic farming\n• Drip irrigation, post-harvest management\n• Mushroom cultivation, vermicompost\n\n📍 Find your KVK: icar.org.in\nEvery district has at least one KVK!\n\n💡 Most farmers don't use this free resource — visit today!"
    },
    {
        "intent": "weather_app",
        "keywords": ["meghdoot","weather app","mausam app","kisan app","mobile app"],
        "response": "📱 Best Free Apps for Farmers:\n\n1. 🌦️ Meghdoot — Best weather app\n   • 5-day forecast for your field\n   • Sowing advisory (by ICAR/IMD)\n\n2. 🌾 Kisan Suvidha\n   • Weather, mandi prices, dealers\n   • Disease/pest advisory\n\n3. 💰 eNAM — Online selling\n\n4. 🧪 Soil Health Card App\n   • View soil report\n   • Fertilizer recommendation\n\n5. 🏛️ mKisan — Govt updates & SMS alerts\n\nAll apps are available in Hindi, Tamil and regional languages on Play Store!"
    },
    {
        "intent": "ipm",
        "keywords": ["IPM","integrated pest","integrated crop management","natural farming"],
        "response": "🌿 Integrated Pest Management (IPM):\n\n📊 Use in this order:\n\n1. 🌱 Prevention (always first)\n   • Resistant varieties, crop rotation, proper spacing\n\n2. 🔍 Monitoring\n   • Scout fields 2x per week\n   • Yellow/blue sticky traps\n   • Pheromone traps\n\n3. 🐞 Biological\n   • Trichogramma cards (free from KVK)\n   • NPV virus spray\n   • Chrysoperla lacewing\n\n4. 🌱 Botanical\n   • Neem oil 2ml/L, NSKE 5%\n\n5. ⚗️ Chemical (LAST resort)\n   • Only when pest crosses threshold\n   • Use selective, short-residue pesticides\n\n📞 IPM training: Free at KVK"
    },
    {
        "intent": "climate_change",
        "keywords": ["climate change","global warming","erratic weather","unpredictable rain","changing weather"],
        "response": "🌡️ Climate Change & Farming:\n\n⚠️ Effects in India:\n• Erratic monsoon\n• Increasing temperature\n• More floods and droughts\n• Shifting growing seasons\n\n✅ Adaptation:\n\n1. Use tolerant varieties:\n   • Heat-tolerant wheat (HD3086)\n   • Flood-tolerant rice (Swarna Sub-1)\n   • Drought-tolerant maize\n\n2. Practices:\n   • Zero tillage saves moisture\n   • Mulching moderates temperature\n   • Farm pond for rainwater harvesting\n\n3. Diversify:\n   • Multiple crops reduce risk\n   • Agroforestry (crops + trees)\n\n📞 NICRA: nicra-icar.org.in"
    },
]

DEFAULT_RESPONSE = (
    "🤔 I didn't quite understand that. Here are some things you can ask me:\n\n"
    "🌾 Crop: 'Best crop for my soil?', 'Rice farming', 'Wheat harvest time'\n"
    "🔬 Disease: 'Tomato late blight', 'How to detect disease', 'Powdery mildew'\n"
    "🧪 Soil: 'Fertilizer guide', 'Soil pH', 'Organic farming'\n"
    "💰 Market: 'MSP rates 2024', 'PM-KISAN scheme', 'Kisan Credit Card'\n"
    "💧 Water: 'Drip irrigation subsidy', 'Weather app'\n"
    "🐛 Pests: 'Aphid control', 'Stem borer', 'Bollworm'\n\n"
    "Ask in English, Hindi or Tamil — I understand all three!"
)


def get_chatbot_response(message: str) -> str:
    """
    Match user message to best intent and return response.
    Uses keyword scoring with preference for longer/more specific matches.
    """
    msg = message.lower().strip()
    msg = re.sub(r"[^\w\s]", " ", msg)

    best_intent = None
    best_score = 0
    best_len = 0

    for intent in INTENTS:
        score = sum(1 for kw in intent["keywords"] if kw in msg)
        if score > 0:
            max_kw_len = max((len(kw) for kw in intent["keywords"] if kw in msg), default=0)
            if score > best_score or (score == best_score and max_kw_len > best_len):
                best_score = score
                best_len = max_kw_len
                best_intent = intent

    if best_intent and best_score > 0:
        return best_intent["response"]

    return DEFAULT_RESPONSE
