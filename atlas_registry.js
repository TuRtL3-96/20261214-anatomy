/**
 * ============================================================================
 * 全身 3D 解剖圖譜總控台 — 模型清冊設定檔（atlas_registry.js · v4）
 * ============================================================================
 * 【v4 全面升級重點】
 * 1. 全站純數字依學習動線順排（完全取消 a/b 編號）：
 *    - head/ 00–12（腦幹→總網→4層密碼本→威利氏環→天幕→海綿竇→眼眶→內聽道→中耳→翼腭窩★P→耳節★O→腦室）
 *    - neck/ 00–08（骨架→筋膜→後三角→前三角→頸根部→甲狀腺→喉→咽）
 *    - vascular_lymph/ 01–02（全頭腦動靜脈血流→頭頸部淋巴 Level I–VI）
 * 2. head/02（原 02a）保留「整對腦神經同時顯示」並新增 Solo 真隱藏、多對複選 Mix、空白畫布與跨 CN 搜尋。
 * 3. 全站 24 分頁皆內建「📝 歷屆考古題高頻考點＆必殺陷阱」提示卡（支援黑底／白底雙模式）。
 */
window.ATLAS_REGISTRY = {
  siteTitle: '全身 3D 互動解剖圖譜總控台 (42 模組終極版)',
  siteSubtitle: 'Head · Neck · Vascular & Whole-Body Atlas v13（7 大部位・42 份互動模組｜納入 16 期末總整理 18 節筆記＋舌與舌骨 16 肌＋頸部 6 次三角完全整合）',
  regions: [
    {
      id: 'head',
      name: '頭部與顱底',
      enName: 'Head & Skull Base (00–16)',
      icon: '🧠',
      accent: '#38bdf8',
      accentSoft: 'rgba(56, 189, 248, 0.14)',
      accentBorder: 'rgba(56, 189, 248, 0.45)',
      mnemonic: '幹・網・本 → 環・頂・竇・眶 → 聽・耳・翼(★P)・節(★O) → 室',
      description: '依解剖動線純數字順排 00–12：腦幹樓層、12 對腦神經與借道（含 Solo/Mix）、四層記憶法與配合題、威利氏環、天幕、海綿竇、眼眶與九方位、內聽道、中耳（耳蝸修正版）、翼腭窩與鼻竇、耳神經節與 TMJ、腦室與 SCALP。',
      storageKey: 'neuro_atlas_00_completed_v1',
      featuredIds: ['00', '02', '07', '15', '16'],
      modules: [
        {
          id: '00', stage: '總控導覽', color: 'cyan', hex: '#38bdf8', countable: false,
          title: '頭部總目錄與記憶宮殿',
          path: 'head/00_head_atlas_guide.html',
          note: 'SVG 記憶宮殿地圖（01–12 學習順排）、分檔邏輯與頭部考古題總覽',
          keywords: '目錄 記憶宮殿 指南 總覽 guide 考古題 講義特註'
        },
        {
          id: '01', stage: '第 1 階段｜中樞與總網', color: 'cyan', hex: '#38bdf8', countable: true,
          title: '腦幹與中腦 3D',
          path: 'head/01_brainstem_midbrain_3d.html',
          note: '2-2-4-4 樓層、IV 背側出交叉、VI 橋延溝出、頸靜脈孔 Vernet 考點',
          keywords: '腦幹 中腦 橋腦 延腦 brainstem midbrain Vernet 基底動脈 pontine'
        },
        {
          id: '02', stage: '第 1 階段｜中樞與總網', color: 'cyan', hex: '#38bdf8', countable: true,
          title: '12 對腦神經與借道 3D',
          path: 'head/02_cranial_nerves_hitchhiking_3d.html',
          note: '保留整條 CN 顯示＋新增 Solo 真隱藏、多對複選 Mix、空白畫布；SVE/孔洞/三叉考點',
          keywords: '腦神經 副交感 借道 cranial nerves hitchhiking CPSO SVE GVE GSE 裂孔 foramen lacerum 鼻尖 external nasal 唾液 帶狀疱疹 Solo Mix'
        },
        {
          id: '03', stage: '第 1 階段｜中樞與總網', color: 'cyan', hex: '#38bdf8', countable: true,
          title: '4 層記憶法與 Ch 14 配合題',
          path: 'head/03_cranial_nerves_4layer_memory.html',
          note: '🔥新增 2×2×2−1=7 胚胎推導邏輯＋CN V3 本體 vs 借道表＋Ch 14 三欄配合題 15 題',
          keywords: '四層記憶法 纖維 記憶宮殿 配合題 matching Part A B C 羅馬數字 15題'
        },
        {
          id: '04', stage: '第 2 階段｜前路：威利氏環→眼眶', color: 'amber', hex: '#f59e0b', countable: true,
          title: '威利氏環與腦神經夾擊',
          path: 'head/04_circle_of_willis_3d.html',
          note: 'PCA/SCA 夾 CN III & IV、PComA 動脈瘤、ACA 單眼失明與腦垂體腫瘤',
          keywords: '威利氏環 夾擊 動脈瘤 circle of willis PCA SCA PComA 視交叉 腦垂體 雙顳側偏盲 上垂體動脈'
        },
        {
          id: '05', stage: '第 2 階段｜前路：威利氏環→眼眶', color: 'amber', hex: '#f59e0b', countable: true,
          title: '動眼神經三角與小腦天幕',
          path: 'head/05_oculomotor_triangle_3d.html',
          note: '海綿竇屋頂入口、前後床突、硬腦膜兩層／皺褶（橫竇 vs 枕竇）與硬膜感覺',
          keywords: '動眼神經三角 天幕 CN3 oculomotor triangle tentorium falx 硬腦膜 蜘蛛膜 雞冠 床突'
        },
        {
          id: '06', stage: '第 2 階段｜前路：威利氏環→眼眶', color: 'amber', hex: '#f59e0b', countable: true,
          title: '雙側海綿竇與靜脈竇交通',
          path: 'head/06_cavernous_sinus_3d.html',
          note: '壁 3-4-V1-V2 / 腔 ICA+VI、眼動脈不穿海綿竇、上唇與拔牙感染逆流',
          keywords: '海綿竇 外展神經 ICA cavernous sinus CN6 岩竇 直竇 橫竇 翼靜脈叢 盲孔 危險三角'
        },
        {
          id: '07', stage: '第 2 階段｜前路：威利氏環→眼眶', color: 'amber', hex: '#f59e0b', countable: true,
          title: '眼眶、眼外肌與睫狀節 (★C)',
          path: 'head/07_orbit_ciliary_ganglion_3d.html',
          note: '🔥升級 3D 眼球肌力學模擬室（單肌拉動＋對正測試位＋雙眼九方位動畫）＋★C 睫狀節',
          keywords: '眼眶 眶上裂 總腱環 睫狀神經節 orbit SOF ciliary ganglion LFT intorsion extorsion 九方位 上斜肌 macula densa 眶下動脈 中央視網膜動脈'
        },
        {
          id: '08', stage: '第 3 階段｜側路：內聽道→耳節', color: 'emerald', hex: '#10b981', countable: true,
          title: 'CPA 與內聽道四象限',
          path: 'head/08_cpa_iam_3d.html',
          note: 'Seven-Up / Coke-Down＋Bill\'s bar＋聽神經瘤＋顳骨岩部骨折（非 Ataxia）',
          keywords: '橋腦小腦角 內聽道 CPA IAM CN7 CN8 聽神經瘤 岩部骨折 ataxia'
        },
        {
          id: '09', stage: '第 3 階段｜側路：內聽道→耳節', color: 'emerald', hex: '#10b981', countable: true,
          title: '中耳鼓室（耳蝸修正）與內耳',
          path: 'head/09_middle_ear_tympanic_3d.html',
          note: '✅耳蝸修正版＋鼓索 vs 鼓室＋聽覺過敏（鐙骨肌）＋骨/膜迷路＆光錐切開考點',
          keywords: '中耳 鼓室 鼓索 鼓室神經 耳蝸 修正 middle ear cochlea chorda tympani 聽覺過敏 鐙骨肌 卵圓窗 圓窗 骨迷路 膜迷路 光錐 壺腹嵴 斑 乳突'
        },
        {
          id: '10', stage: '第 3 階段｜側路：內聽道→耳節', color: 'emerald', hex: '#10b981', countable: true,
          title: '翼腭窩 (★P) 與鼻腔副鼻竇',
          path: 'head/10_pterygopalatine_fossa_3d.html',
          note: '★P 翼腭節＋七大通道＋副鼻竇開口（鼻淚管下鼻道）＋Kiesselbach 五動脈',
          keywords: '翼腭窩 翼腭神經節 淚腺 pterygopalatine fossa PPF V2 七通道 副鼻竇 鼻淚管 下鼻道 半月裂孔 犬齒窩 犁骨 Kiesselbach 鼻出血'
        },
        {
          id: '11', stage: '第 3 階段｜側路：內聽道→耳節', color: 'emerald', hex: '#10b981', countable: true,
          title: '耳神經節 (★O)、TMJ 與腮腺',
          path: 'head/11_otic_ganglion_3d.html',
          note: '★O 耳節＋耳顳夾 MMA＋腮腺三明治 N-V-A＋TMJ 轉移痛、咀嚼肌與乳齒 20 顆',
          keywords: '耳神經節 顳下窩 腮腺 otic ganglion MMA CN9 V3 TMJ 顳顎關節 翼外肌 咬肌 頰肌 乳齒 大耳神經'
        },
        {
          id: '12', stage: '第 4 階段｜大腦深層與頭皮', color: 'violet', hex: '#a855f7', countable: true,
          title: '腦室、邊緣 C 型與 SCALP',
          path: 'head/12_ventricles_limbic_3d.html',
          note: 'CSF＋尾狀核／海馬迴／穹窿＋Basal ganglia 陷阱＋頭皮 SCALP 五層考點',
          keywords: '腦室 邊緣系統 海馬迴 尾狀核 穹窿 ventricles limbic CSF basal ganglia SCALP 頭皮 鵝蛋 黑眼圈 枕額肌'
        },
        {
          id: '13', stage: '第 4 階段｜頭部空間拼圖補完 (NEW!)', color: 'violet', hex: '#a855f7', countable: true,
          title: '🆕 顱底內外面孔洞全景 3D',
          path: 'head/13_skull_base_foramina_3d.html',
          note: '三階顱窩地形＋15 大孔洞神經血管實穿＋內面／下面翻轉＋S-R-O 與破裂孔軟骨陷阱',
          keywords: '顱底孔洞 skull base foramina Standing Room Only SOF rotundum ovale spinosum lacerum carotid canal jugular hypoglossal stylomastoid'
        },
        {
          id: '14', stage: '第 4 階段｜頭部空間拼圖補完 (NEW!)', color: 'violet', hex: '#a855f7', countable: true,
          title: '🆕 鼻腔、副鼻竇與 Kiesselbach 3D',
          path: 'head/14_nasal_cavity_paranasal_sinuses_3d.html',
          note: '一鍵掀開三片鼻甲看 4 大副鼻竇與下鼻道鼻淚管＋鼻中隔 Kiesselbach 五動脈動態流光',
          keywords: '鼻腔 副鼻竇 nasal cavity paranasal sinus conchae meatus semilunar hiatus nasolacrimal duct kiesselbach epistaxis vomer canine fossa'
        },
        {
          id: '15', stage: '第 4 階段｜頭部空間拼圖補完 (NEW!)', color: 'violet', hex: '#a855f7', countable: true,
          title: '🆕 視覺傳導路徑與視野缺損實驗室 3D',
          path: 'head/15_visual_pathway_field_defects_3d.html',
          note: '8 大病灶點截斷視覺纖維＋即時左右眼視野計 (Bitemporal / Meyer\'s Pie in Sky / 黃斑保留) ＋反推測驗',
          keywords: '視覺路徑 視野缺損 偏盲 visual pathway optic chiasm bitemporal hemianopia Meyer loop pie in the sky macular sparing LGN calcarine RAPD'
        },
        {
          id: '16', stage: '第 4 階段｜頭部空間拼圖補完 (NEW!)', color: 'violet', hex: '#a855f7', countable: true,
          title: '📖 解剖學期末複習總整理（18 節零缺漏筆記＋挖空自測）',
          path: 'head/16_final_exam_master_review.html',
          note: '考前 3 分鐘急救包＋C-S-T-A-T / T-S-F-I-T-O / 乳頭體 / CN XI 腦脊根 / 4 種岩神經 / 舌與舌骨 16 塊肌字根破解',
          keywords: '期末複習總整理 急救包 C-S-T-A-T T-S-F-I-T-O 乳頭體 Wernicke Korsakoff Sylvian triangle CN XI 腦根 脊髓根 Otic plexus 輪廓乳頭 16塊肌 G-T Stylo'
        }
      ]
    },
    {
      id: 'neck',
      name: '頸部構造',
      enName: 'Neck I & II (00–08)',
      icon: '🦴',
      accent: '#f59e0b',
      accentSoft: 'rgba(245, 158, 11, 0.14)',
      accentBorder: 'rgba(245, 158, 11, 0.45)',
      mnemonic: 'C3 舌骨・C4 甲軟・C6 環軟・T1 胸口',
      description: '頸椎高度、深頸筋膜與頸動脈鞘、頸後與頸前六大次三角（含口底肌層與 CVC）、頸根部 7 層排隊與鎖骨下動脈、甲狀腺被囊、喉軟骨聲帶力學與咽部四大間隙。',
      storageKey: 'neck_atlas_00_08_completed_v1',
      featuredIds: ['00', '02', '04', '05', '07', '08'],
      modules: [
        {
          id: '00', stage: '總控導覽', color: 'cyan', hex: '#38bdf8', countable: false,
          title: '頸部總目錄與高度索引',
          path: 'neck/00_neck_atlas_guide.html',
          note: 'C1–T5 脊椎高度對照・Zone I–III・頸部考古題 6 大鐵票總覽',
          keywords: '頸部目錄 脊椎高度 Zone neck guide 考古題'
        },
        {
          id: '01', stage: 'Neck I｜骨架、筋膜與前後三角', color: 'cyan', hex: '#38bdf8', countable: true,
          title: '頸部骨骼與寰樞關節',
          path: 'neck/01_cervical_bones_joints_3d.html',
          note: 'C1 無椎體、C2 齒突、C7 有橫突孔不分叉；C3 舌骨、C4 分叉、C6 氣管食道起點',
          keywords: '頸椎 寰樞關節 齒突 舌骨 cervical bones joints C1 C2 C6 C7 橫突孔'
        },
        {
          id: '02', stage: 'Neck I｜骨架、筋膜與前後三角', color: 'cyan', hex: '#38bdf8', countable: true,
          title: '頸部筋膜分層與感染空間',
          path: 'neck/02_cervical_fascia_spaces_3d.html',
          note: '頸闊肌/EJV 在包覆外、甲狀腺真被囊≠氣管前、翼筋膜至 C7、頸動脈鞘不含 ECA',
          keywords: '深頸筋膜 咽後間隙 危險間隙 頸動脈鞘 fascia spaces investing pretracheal alar platysma'
        },
        {
          id: '03', stage: 'Neck I｜骨架、筋膜與前後三角', color: 'amber', hex: '#f59e0b', countable: true,
          title: '頸後三角、頸叢與斜角肌',
          path: 'neck/03_posterior_triangle_plexus_3d.html',
          note: 'Erb\'s point、大枕非頸叢、膈神經→鎖骨上肩膀轉移痛、CN XI 垂肩',
          keywords: '頸後三角 枕三角 鎖骨上三角 斜角肌 膈神經 臂神經叢 posterior triangle scalene Erb 大枕神經 副神經'
        },
        {
          id: '04', stage: 'Neck I｜骨架、筋膜與前後三角', color: 'amber', hex: '#f59e0b', countable: true,
          title: '頸前三角、舌骨肌與頸動脈',
          path: 'neck/04_anterior_triangle_carotid_3d.html',
          note: '四次三角、Zone II、鎖骨上小窩 CVC→IJV、C1 搭 XII 雙兄弟、口底肌層與舌頭味覺',
          keywords: '頸前三角 下頷下 頸動脈三角 舌骨肌 頸袢 anterior triangle carotid ansa CVC lesser supraclavicular IJV 舌頭 辣覺 味覺 口底 莖突三肌'
        },
        {
          id: '05', stage: 'Neck II｜頸根部與內分泌層', color: 'emerald', hex: '#10b981', countable: true,
          title: '頸根部、椎前肌與鎖骨下動脈',
          path: 'neck/05_root_of_neck_prevertebral_3d.html',
          note: '頸根部由後往前 7 層排隊、頭長肌在頸長肌上外側、斜角肌肋骨附著、鎖骨下三段',
          keywords: '頸根部 鎖骨下動脈 喉返神經 交感神經幹 星狀神經節 root of neck 頭長肌 頸長肌 肋頸幹 深頸動脈'
        },
        {
          id: '06', stage: 'Neck II｜頸根部與內分泌層', color: 'emerald', hex: '#10b981', countable: true,
          title: '甲狀腺、副甲狀腺與氣管食道',
          path: 'neck/06_thyroid_parathyroid_trachea_3d.html',
          note: '真被囊 vs 氣管前假鞘、TSH 調控、下甲狀腺靜脈入頭臂靜脈、術後沙啞傷 RLN',
          keywords: '甲狀腺 副甲狀腺 氣管 食道 喉返神經 thyroid parathyroid trachea capsule sheath TSH'
        },
        {
          id: '07', stage: 'Neck II｜呼吸與消化臟器層', color: 'violet', hex: '#a855f7', countable: true,
          title: '喉部軟骨、內在膜與聲帶力學',
          path: 'neck/07_larynx_skeleton_mechanics_3d.html',
          note: '單/對軟骨、甲狀舌骨膜（內喉+上喉動脈）、唯一開聲門後環杓、唯一外喉環甲肌',
          keywords: '喉 聲帶 環甲肌 後環杓肌 彈性圓錐 larynx vocal fold 甲狀舌骨膜 外喉神經 內喉神經 高音 沙啞'
        },
        {
          id: '08', stage: 'Neck II｜呼吸與消化臟器層', color: 'violet', hex: '#a855f7', countable: true,
          title: '咽部四大間隙、軟腭與梨狀窩',
          path: 'neck/08_pharynx_constrictor_gaps_3d.html',
          note: '四間隙（腭帆張肌不穿第 1 隙）、莖突咽 IX、梨狀窩在喉咽、吞嚥嗆咳與扁桃腺',
          keywords: '咽 咽縮肌 梨狀窩 瓦氏環 四大間隙 pharynx constrictor 腭帆張肌 莖突咽肌 扁桃腺 吞嚥嗆咳 頰肌'
        }
      ]
    },
    {
      id: 'vascular_lymph',
      name: '頭頸血流與淋巴',
      enName: 'Vascular & Lymphatics (01–02)',
      icon: '🩸',
      accent: '#10b981',
      accentSoft: 'rgba(16, 185, 129, 0.14)',
      accentBorder: 'rgba(16, 185, 129, 0.45)',
      mnemonic: 'ECA 8 支防冒充・肩胛舌骨分上下深頸・左胸管入左靜脈角',
      description: '貫穿頭顱與頸部的系統總覽（純數字 01–02）：85 段全頭腦動靜脈血流（含 ECA 冒充陷阱、MMA 硬膜外血腫、Kiesselbach 五動脈）＋ 53 項頭頸淋巴 Level I–VI 與哨兵結。',
      storageKey: 'vasc_lymph_atlas_completed_v1',
      featuredIds: ['01', '02'],
      modules: [
        {
          id: '01', stage: '頭頸系統整合｜血流篇', color: 'emerald', hex: '#10b981', countable: true,
          title: '全頭腦動靜脈血流 3D（85 段）',
          path: 'vascular_lymph/01_head_brain_vascular_flow_3d.html',
          note: '7 大系統複選＋空白畫布＋ECA 冒充動脈陷阱＋上頷三段＋MMA 結紮＋鼻出血五動脈',
          keywords: '血流 動靜脈 威利氏環 危險三角 鼻出血 Kiesselbach ECA ICA 上頷動脈 MMA 硬膜外血腫 靜脈竇'
        },
        {
          id: '02', stage: '頭頸系統整合｜淋巴篇', color: 'emerald', hex: '#10b981', countable: true,
          title: '頭頸部淋巴系統 Level I–VI 3D',
          path: 'vascular_lymph/02_head_neck_lymphatics_3d.html',
          note: '肩胛舌骨肌分上下深頸、上唇/下唇外側→下頷下、舌尖→頦下/肩胛舌骨肌結、扁桃腺→二腹肌結',
          keywords: '淋巴 Level I-VI 領圈 胸管 Virchow 二腹肌頸靜脈結 肩胛舌骨肌頸靜脈結 舌尖 下唇 扁桃腺 lymphatics'
        }
      ]
    },
    {
      id: 'thorax',
      name: '胸腔構造',
      enName: 'Thorax & Mediastinum (01–03)',
      icon: '🫀',
      accent: '#f43f5e',
      accentSoft: 'rgba(244, 63, 94, 0.14)',
      accentBorder: 'rgba(244, 63, 94, 0.45)',
      mnemonic: 'T4–T5 胸骨角・膈前迷後・I Ate 10 Eggs At 12・RALS',
      description: '無縫銜接頸根部 05：縱膈四分區、膈神經 vs. 迷走神經跨肺根、奇靜脈弓與胸管 T5 跨線、橫／斜心包竇與冠狀血流、肋膜 8-10-12 與橫膈三裂孔。',
      storageKey: 'thorax_atlas_completed_v1',
      featuredIds: ['01', '02', '03'],
      modules: [
        {
          id: '01', stage: '胸腔整合｜縱膈與神經管線', color: 'rose', hex: '#f43f5e', countable: true,
          title: '🆕 縱膈、膈/迷走神經、奇靜脈與胸管 3D',
          path: 'thorax/01_mediastinum_nerves_thoracic_duct_3d.html',
          note: 'T4–T5 胸骨角平面、膈前迷後、左右喉返神經、奇靜脈跨右肺根、胸管 T5 由右跨左',
          keywords: '縱膈 mediastinum sternal angle T4 T5 phrenic vagus RLN azygos thoracic duct chylothorax LARP'
        },
        {
          id: '02', stage: '胸腔整合｜心包膜與冠狀循環', color: 'rose', hex: '#f43f5e', countable: true,
          title: '🆕 心臟、橫/斜心包竇與冠狀血流 3D',
          path: 'thorax/02_heart_pericardial_sinuses_coronary_3d.html',
          note: '橫心包竇 (前動後靜手術鉗夾) vs. 斜心包竇 (左心房後盲袋)、LAD/LCx/RCA/PDA 與冠狀竇動態流光',
          keywords: '心臟 心包膜 heart pericardium transverse sinus oblique sinus LAD LCx RCA PDA coronary sinus APTM'
        },
        {
          id: '03', stage: '胸腔整合｜肋膜、肺根與橫膈', color: 'rose', hex: '#f43f5e', countable: true,
          title: '🆕 肋膜、左右肺根 (RALS) 與橫膈三裂孔 3D',
          path: 'thorax/03_pleura_lung_hilum_diaphragm_3d.html',
          note: '肺 6-8-10 vs. 肋膜 8-10-12、右肺動脈前／左肺動脈上 (RALS)、T8/T10/T12 橫膈裂孔與肋溝 V-A-N',
          keywords: '肋膜 肺根 橫膈 pleura costodiaphragmatic recess hilum RALS diaphragm T8 T10 T12 intercostal VAN'
        }
      ]
    },
    {
      id: 'abdomen',
      name: '腹腔構造',
      enName: 'Abdomen (01–04)',
      icon: '🩺',
      accent: '#fb923c',
      accentSoft: 'rgba(251, 146, 60, 0.14)',
      accentBorder: 'rgba(251, 146, 60, 0.45)',
      mnemonic: 'M-A-L-T 腹股溝管・SAD PUCKER・12-1-3-4 腹主動脈・腎門 V-A-P',
      description: '二中期考高分核心：腹股溝管六壁與直／斜疝氣、腹膜網膜囊與肝門三合體、腹主動脈與門靜脈四大吻合、腎筋膜融合與腰神經叢穿腰大肌三面。',
      storageKey: 'abdomen_atlas_completed_v1',
      featuredIds: ['01', '02', '03', '04'],
      modules: [
        {
          id: '01', stage: '腹腔核心｜腹壁與疝氣', color: 'amber', hex: '#fb923c', countable: true,
          title: '🆕 腹股溝管六壁、海氏三角與直/斜疝 3D',
          path: 'abdomen/01_inguinal_canal_hernia_3d.html',
          note: 'MALT 四壁兩環、Inferior Epigastric 分直疝(內)/斜疝(外)、弓狀線以下無後鞘、精索三層膜',
          keywords: '腹股溝管 疝氣 inguinal canal Hesselbach direct indirect hernia inferior epigastric arcuate line MALT'
        },
        {
          id: '02', stage: '腹腔核心｜腹膜與網膜囊', color: 'amber', hex: '#fb923c', countable: true,
          title: '🆕 腹膜、網膜囊、網膜孔與肝門三合體 3D',
          path: 'abdomen/02_peritoneum_lesser_sac_portal_triad_3d.html',
          note: 'Epiploic Foramen of Winslow 四邊界、Hepatoduodenal Ligament 內肝門三合體 (DAV)、SAD PUCKER',
          keywords: '腹膜 網膜囊 網膜孔 肝門三合體 peritoneum lesser sac omental bursa Winslow portal triad hepatoduodenal SAD PUCKER'
        },
        {
          id: '03', stage: '腹腔核心｜大血管與門脈高壓', color: 'amber', hex: '#fb923c', countable: true,
          title: '🆕 腹主動脈 (Celiac/SMA/IMA) 與門靜脈 3D',
          path: 'abdomen/03_abdominal_aorta_portal_system_3d.html',
          note: 'T12/L1/L3/L4 高度、胡桃鉗症候群、SMV+Splenic 匯成門靜脈與食／臍／直／後四大門腔吻合',
          keywords: '腹主動脈 腹腔幹 門靜脈 abdominal aorta celiac SMA IMA nutcracker portal vein portacaval anastomosis caput medusae'
        },
        {
          id: '04', stage: '腹腔核心｜後腹壁與腰神經叢', color: 'amber', hex: '#fb923c', countable: true,
          title: '🆕 腎筋膜、腎門 V-A-P 與腰神經叢 3D',
          path: 'abdomen/04_retroperitoneum_kidney_lumbar_plexus_3d.html',
          note: '腎筋膜內連 Psoas 外連 Transversalis、腎門 V-A-P、輸尿管三狹窄、乳糜池與腰神經叢穿腰大肌三面',
          keywords: '後腹壁 腎筋膜 腰神經叢 retroperitoneum renal fascia psoas transversalis VAP ureter cisterna chyli lumbar plexus lumbosacral trunk'
        }
      ]
    },
    {
      id: 'pelvis_perineum',
      name: '骨盆與會陰',
      enName: 'Pelvis & Perineum (01–02)',
      icon: '🧬',
      accent: '#ec4899',
      accentSoft: 'rgba(236, 72, 153, 0.14)',
      accentBorder: 'rgba(236, 72, 153, 0.45)',
      mnemonic: '水在橋下流 (Ureter Under Bridge)・男深球對女淺巴・S2-3-4',
      description: '男女立體一鍵切換：骨盆入口界線、坐骨棘分大小孔、提肛肌與 Douglas 陷凹、會陰膜上下深淺隙、Alcock\'s 陰部管與尿道破裂液體擴散。',
      storageKey: 'pelvis_atlas_completed_v1',
      featuredIds: ['01', '02'],
      modules: [
        {
          id: '01', stage: '骨盆會陰｜入口、盆底與腹膜', color: 'rose', hex: '#ec4899', countable: true,
          title: '🆕 骨盆入口、提肛肌與男女腹膜陷凹 3D',
          path: 'pelvis_perineum/01_pelvic_inlet_floor_peritoneum_3d.html',
          note: 'Linea Terminalis 三骨、坐骨棘與陰部神經阻斷、前列腺完全無腹膜、男女「水在橋下流」切換',
          keywords: '骨盆 提肛肌 腹膜陷凹 水在橋下流 pelvis linea terminalis ischial spine levator ani Douglas prostate ureter uterine artery'
        },
        {
          id: '02', stage: '骨盆會陰｜會陰深淺隙與陰部管', color: 'rose', hex: '#ec4899', countable: true,
          title: '🆕 會陰膜、深淺隙 (男女切換) 與陰部管 3D',
          path: 'pelvis_perineum/02_perineal_pouches_pudendal_canal_3d.html',
          note: '會陰深隙 (Cowper\'s) vs. 淺隙 (Bartholin\'s/前庭球/陰莖腳)、Alcock\'s 陰部管、Colles\' 筋膜擴散與淋巴',
          keywords: '會陰 深隙 淺隙 陰部管 perineum perineal membrane deep superficial pouch Cowper Bartholin Alcock pudendal canal Colles'
        }
      ]
    },
    {
      id: 'limbs',
      name: '背部與上下肢',
      enName: 'Back, Upper & Lower Limbs (01–05)',
      icon: '💪',
      accent: '#8b5cf6',
      accentSoft: 'rgba(139, 92, 246, 0.14)',
      accentBorder: 'rgba(139, 92, 246, 0.45)',
      mnemonic: 'SIFEDA 穿刺・MARMU 臂叢・MBBR 肘窩・NAVEL 鼠蹊・Tom Dick Harry',
      description: '全學期所有狹窄神經血管隧道一次收齊：脊柱韌帶與枕下三角、臂叢與四邊/三邊孔、肘窩/腕隧道/Guyon 氏管、後腹股溝 NAVEL/內收肌管/梨狀肌、膕窩/膝韌帶/踝隧道。',
      storageKey: 'limbs_atlas_completed_v1',
      featuredIds: ['01', '02', '03', '04', '05'],
      modules: [
        {
          id: '01', stage: '背部脊柱｜韌帶與枕下三角', color: 'violet', hex: '#8b5cf6', countable: true,
          title: '🆕 脊柱韌帶、椎間盤突出與枕下三角 3D',
          path: 'limbs/01_back_spine_ligaments_suboccipital_3d.html',
          note: '枕下三角 (椎動脈 V3+C1)＋大枕神經 (C2)、五大韌帶、椎間盤後外側壓下位神經根與腰椎穿刺層次',
          keywords: '背部 脊柱 枕下三角 椎間盤 back spine ligaments ALL PLL flavum suboccipital triangle disc herniation lumbar puncture'
        },
        {
          id: '02', stage: '上肢核心｜臂叢與後肩胛三洞', color: 'violet', hex: '#8b5cf6', countable: true,
          title: '🆕 臂神經叢、腋動脈與四邊/三邊孔 3D',
          path: 'limbs/02_brachial_plexus_axilla_spaces_3d.html',
          note: '5-3-2-3-5 M 字型纏繞第 2 段腋動脈、四邊孔 (Axillary n.)、三邊孔 (Circumflex Scapular a.)、三邊間隙 (Radial n.)',
          keywords: '臂神經叢 腋動脈 四邊孔 三邊孔 brachial plexus axillary artery quadrangular triangular space Erb Klumpke radial'
        },
        {
          id: '03', stage: '上肢通道｜肘窩、腕隧道與鼻煙盒', color: 'violet', hex: '#8b5cf6', countable: true,
          title: '🆕 肘窩、腕隧道 vs. Guyon 氏管 3D',
          path: 'limbs/03_upper_limb_tunnels_cubital_carpal_3d.html',
          note: '肘窩 MBBR＋二頭肌腱膜、腕隧道 9 肌腱＋正中神經 (掌皮支走上方免麻)、Guyon\'s Canal 尺神經動脈與鼻煙盒',
          keywords: '肘窩 腕隧道 鼻煙盒 cubital fossa MBBR carpal tunnel Guyon canal median ulnar palmar cutaneous snuffbox scaphoid'
        },
        {
          id: '04', stage: '下肢近端｜NAVEL、內收肌管與臀部', color: 'violet', hex: '#8b5cf6', countable: true,
          title: '🆕 後腹股溝 NAVEL、內收肌管與臀部 3D',
          path: 'limbs/04_lower_limb_femoral_adductor_gluteal_3d.html',
          note: '肌腔隙 vs. 血管腔隙 (股神經不在股鞘內！)、內收肌管三壁與隱神經、臀部梨狀肌上下孔 (上臀 vs. 坐骨神經)',
          keywords: '後腹股溝 NAVEL 股三角 內收肌管 臀部 梨狀肌 retroinguinal femoral sheath adductor canal saphenous piriformis sciatic gluteal'
        },
        {
          id: '05', stage: '下肢遠端｜膝關節、膕窩與踝隧道', color: 'violet', hex: '#8b5cf6', countable: true,
          title: '🆕 膕窩 N-V-A、膝韌帶與踝隧道 3D',
          path: 'limbs/05_knee_popliteal_tarsal_tunnel_3d.html',
          note: '膕窩淺到深 N-V-A、ACL/PCL/Unhappy Triad＋膕肌解鎖、總腓神經繞腓骨頸 (垂足) 與踝隧道 Tom Dick Harry',
          keywords: '膝關節 膕窩 踝隧道 knee ACL PCL MCL Unhappy triad popliteus popliteal fossa NVA common fibular tarsal tunnel'
        }
      ]
    }
  ],
  examScopes: [
    {
      id: 'final_exam',
      icon: '🎯',
      badge: '期末考主戰場 (28 模組)',
      title: '期末考專區｜頭頸部・腦神經・血流淋巴',
      accent: '#38bdf8',
      accentBorder: 'rgba(56, 189, 248, 0.5)',
      desc: '完整涵蓋期末考古題 14 章（M105–M114）：頭部 00–16（含 3D 眼球肌力學、顱底孔洞、鼻竇、視野缺損實驗室與 16 期末總整理 18 節筆記）、頸部 00–08、頭頸血流與淋巴 01–02。',
      regionIds: ['head', 'neck', 'vascular_lymph']
    },
    {
      id: 'midterm2_exam',
      icon: '🔥',
      badge: '二中期考＆國考高頻 (12 模組)',
      title: '二中期考專區｜腹腔・骨盆會陰・下肢・顱底',
      accent: '#fb923c',
      accentBorder: 'rgba(251, 146, 60, 0.5)',
      desc: '對應 628 題二中期考詳解：腹股溝管／腹膜三合體／門靜脈／腎筋膜腰叢（腹 01–04）、骨盆入口／水在橋下流／會陰深淺隙（骨盆 01–02）、NAVEL／內收肌管／膕窩膝踝（下肢 04–05）與顱底鼻竇（頭 13–14）。',
      picks: [
        ['abdomen','01'],['abdomen','02'],['abdomen','03'],['abdomen','04'],
        ['pelvis_perineum','01'],['pelvis_perineum','02'],
        ['limbs','04'],['limbs','05'],
        ['head','13'],['head','14']
      ]
    },
    {
      id: 'midterm1_exam',
      icon: '🦴',
      badge: '一中基礎＆國考必備 (6 模組)',
      title: '一中基礎專區｜背部脊柱・胸腔縱膈・上肢通道',
      accent: '#a855f7',
      accentBorder: 'rgba(168, 85, 247, 0.5)',
      desc: '串聯上半身大血管神經與國考經典隧道：脊柱韌帶與枕下三角（背 01）、縱膈胸管／心包竇冠狀動脈／肺根橫膈（胸 01–03）、臂神經叢四邊孔與肘窩腕隧道（上肢 02–03）。',
      picks: [
        ['limbs','01'],['limbs','02'],['limbs','03'],
        ['thorax','01'],['thorax','02'],['thorax','03']
      ]
    }
  ],
  upcomingRegions: [
    { icon: '🧬', name: '神經解剖進階（Neuroanatomy Pathways）', hint: '預留擴充：脊髓傳導束・基底核迴路・腦幹切片' },
    { icon: '👶', name: '胚胎發育（Embryology 3D）', hint: '預留擴充：咽弓衍生物・心臟折疊・腸管旋轉' }
  ]
};
