/**
 * ============================================================================
 * 全身 3D 解剖圖譜總控台 — 模型清冊設定檔（atlas_registry.js）
 * ============================================================================
 * 【未來如何新增模型或新部位（如胸部、腹部、四肢）？】
 * 1. 新增一個新部位：
 *    - 在網站根目錄新建資料夾（例如 thorax/），把 .html 模型放進去。
 *    - 在下方 regions 陣列尾端照格式貼上一組新的區塊物件即可！
 * 2. 在既有部位增加模型：
 *    - 把新 .html 丟進對應資料夾（例如 head/ 或 neck/）。
 *    - 在該部位的 modules 陣列多加一行 { id, stage, color, hex, countable, title, path, note, keywords } 即可！
 * 3. 更新舊模型（例如修正 05b）：
 *    - 直接把新 .html 用相同檔名丟進對應資料夾覆蓋舊檔，不用動到這份檔案！
 */
window.ATLAS_REGISTRY = {
  siteTitle: '3D 互動解剖圖譜總控台',
  siteSubtitle: 'Head · Neck · Vascular & Lymphatics v3（黑底／白底一鍵切換・預設黑底＋全 24 頁即時搜尋＋個別眼睛統一控制）',
  regions: [
    {
      id: 'head',
      name: '頭部與顱底',
      enName: 'Head & Skull Base',
      icon: '🧠',
      accent: '#38bdf8',
      accentSoft: 'rgba(56, 189, 248, 0.14)',
      accentBorder: 'rgba(56, 189, 248, 0.45)',
      mnemonic: '幹・網・頂・竇，耳・耳・翼・室',
      description: '腦幹樓層、12 對腦神經與副交感借道、海綿竇、眼眶、內聽道與中耳鼓室（已更新耳蝸修正版）、耳神經節、翼腭窩與腦室邊緣系統。',
      storageKey: 'neuro_atlas_00_completed_v1',
      featuredIds: ['00', '02a', '05b', '08'],
      modules: [
        {
          id: '00', stage: '總控導覽', color: 'cyan', hex: '#38bdf8', countable: false,
          title: '頭部總目錄與記憶宮殿',
          path: 'head/00_anatomy_atlas_guide.html',
          note: 'SVG 記憶宮殿地圖、分檔邏輯與全口訣',
          keywords: '目錄 記憶宮殿 指南 總覽 guide'
        },
        {
          id: '01', stage: '第 1 階段｜中樞與總網', color: 'cyan', hex: '#38bdf8', countable: true,
          title: '腦幹與中腦 3D',
          path: 'head/01_brainstem_midbrain_3d.html',
          note: '2-2-4-4 樓層、Tectum/Tegmentum 與椎基底動脈',
          keywords: '腦幹 中腦 橋腦 延腦 brainstem midbrain'
        },
        {
          id: '02a', stage: '第 1 階段｜中樞與總網', color: 'cyan', hex: '#38bdf8', countable: true,
          title: '12 對腦神經與借道 3D',
          path: 'head/02a_cranial_nerves_hitchhiking_3d.html',
          note: '37 分段＋4 副交感核＋C-P-S-O 借道全路徑',
          keywords: '腦神經 副交感 借道 cranial nerves hitchhiking CPSO'
        },
        {
          id: '02b', stage: '第 1 階段｜中樞與總網', color: 'cyan', hex: '#38bdf8', countable: true,
          title: '4 層記憶法與宮殿圖卡',
          path: 'head/02b_cranial_nerves_4layer_memory.html',
          note: '7 大纖維宮殿速查（已內嵌高畫質圖卡）',
          keywords: '四層記憶法 纖維 記憶宮殿 腦神經 memory palace'
        },
        {
          id: '03a', stage: '第 2 階段｜中顱窩往眼眶', color: 'amber', hex: '#f59e0b', countable: true,
          title: '動眼神經三角與小腦天幕',
          path: 'head/03a_oculomotor_triangle_3d.html',
          note: '海綿竇屋頂入口＋硬腦膜皺襞立體交錯',
          keywords: '動眼神經三角 天幕 CN3 oculomotor triangle tentorium'
        },
        {
          id: '03b', stage: '第 2 階段｜中顱窩往眼眶', color: 'amber', hex: '#f59e0b', countable: true,
          title: '威利氏環與腦神經夾擊',
          path: 'head/03b_circle_of_willis_3d.html',
          note: 'PCA/SCA 夾 CN III、PComA 動脈瘤與視交叉',
          keywords: '威利氏環 夾擊 動脈瘤 circle of willis PCA SCA PComA'
        },
        {
          id: '04a', stage: '第 2 階段｜中顱窩往眼眶', color: 'amber', hex: '#f59e0b', countable: true,
          title: '雙側海綿竇內部層次',
          path: 'head/04a_cavernous_sinus_3d.html',
          note: '外側壁 3-4-V1-V2 / 腔內 ICA＋CN VI',
          keywords: '海綿竇 外展神經 ICA cavernous sinus CN6'
        },
        {
          id: '04b', stage: '第 2 階段｜中顱窩往眼眶', color: 'amber', hex: '#f59e0b', countable: true,
          title: '眼眶、總腱環與睫狀節',
          path: 'head/04b_orbit_ciliary_ganglion_3d.html',
          note: '★C 睫狀神經節＋眶上裂總腱環內外分流',
          keywords: '眼眶 眶上裂 總腱環 睫狀神經節 orbit SOF ciliary ganglion'
        },
        {
          id: '05a', stage: '第 3 階段｜岩部往骨縫', color: 'emerald', hex: '#10b981', countable: true,
          title: 'CPA 與內聽道四象限',
          path: 'head/05a_cpa_iam_3d.html',
          note: 'Seven-Up / Coke-Down＋Bill\'s bar 四象限',
          keywords: '橋腦小腦角 內聽道 CPA IAM CN7 CN8'
        },
        {
          id: '05b', stage: '第 3 階段｜岩部往骨縫', color: 'emerald', hex: '#10b981', countable: true,
          title: '中耳鼓室（耳蝸方向修正版）',
          path: 'head/05b_middle_ear_tympanic_3d.html',
          note: '✅ 已修正耳蝸（蝸底後內對內聽道／蝸頂前外貼 ICA）＋鼓索 vs 鼓室神經',
          keywords: '中耳 鼓室 鼓索 鼓室神經 耳蝸 修正 middle ear cochlea chorda tympani'
        },
        {
          id: '06', stage: '第 3 階段｜岩部往骨縫', color: 'emerald', hex: '#10b981', countable: true,
          title: '雙側耳神經節與顳下窩',
          path: 'head/06_otic_ganglion_3d.html',
          note: '★O 耳神經節＋耳顳神經雙根夾 MMA＋腮腺副交感',
          keywords: '耳神經節 顳下窩 腮腺 otic ganglion MMA CN9 V3'
        },
        {
          id: '07', stage: '第 3 階段｜岩部往骨縫', color: 'emerald', hex: '#10b981', countable: true,
          title: '雙側翼腭窩與翼腭節',
          path: 'head/07_pterygopalatine_fossa_3d.html',
          note: '★P 翼腭神經節＋Vidian n.＋三層骨縫漏斗',
          keywords: '翼腭窩 翼腭神經節 淚腺 pterygopalatine fossa PPF V2'
        },
        {
          id: '08', stage: '第 4 階段｜大腦 C 型系統', color: 'violet', hex: '#a855f7', countable: true,
          title: '腦室系統與邊緣 C 型結構',
          path: 'head/08_ventricles_limbic_3d.html',
          note: 'CSF 循環＋尾狀核＋海馬迴＋穹窿＋虛擬切片',
          keywords: '腦室 邊緣系統 海馬迴 尾狀核 穹窿 ventricles limbic CSF'
        }
      ]
    },
    {
      id: 'neck',
      name: '頸部構造',
      enName: 'Neck I & II',
      icon: '🦴',
      accent: '#f59e0b',
      accentSoft: 'rgba(245, 158, 11, 0.14)',
      accentBorder: 'rgba(245, 158, 11, 0.45)',
      mnemonic: 'C3 舌骨・C4 甲軟・C6 環軟・T1 胸口',
      description: '頸椎與寰樞關節、深頸筋膜與縱膈感染空間、頸後與頸前六大次三角、頸根部與交感幹、甲狀腺／副甲狀腺、喉軟骨聲帶力學與咽部四大間隙。',
      storageKey: 'neck_atlas_00_08_completed_v1',
      featuredIds: ['00', '02', '04', '07'],
      modules: [
        {
          id: '00', stage: '總控導覽', color: 'cyan', hex: '#38bdf8', countable: false,
          title: '頸部總目錄與高度索引',
          path: 'neck/00_neck_atlas_guide.html',
          note: 'C1–T5 脊椎高度對照・Zone I–III・五大空間考點',
          keywords: '頸部目錄 脊椎高度 Zone neck guide'
        },
        {
          id: '01', stage: 'Neck I｜骨架、筋膜與前後三角', color: 'cyan', hex: '#38bdf8', countable: true,
          title: '頸部骨骼與寰樞關節',
          path: 'neck/01_cervical_bones_joints_3d.html',
          note: 'C1–T1 骨架・齒突與翼韌帶・椎動脈穿孔',
          keywords: '頸椎 寰樞關節 齒突 舌骨 cervical bones joints'
        },
        {
          id: '02', stage: 'Neck I｜骨架、筋膜與前後三角', color: 'cyan', hex: '#38bdf8', countable: true,
          title: '頸部筋膜分層與感染空間',
          path: 'neck/02_cervical_fascia_spaces_3d.html',
          note: '四層深頸筋膜・咽後 vs 危險間隙縱膈路徑',
          keywords: '深頸筋膜 咽後間隙 危險間隙 頸動脈鞘 fascia spaces'
        },
        {
          id: '03', stage: 'Neck I｜骨架、筋膜與前後三角', color: 'amber', hex: '#f59e0b', countable: true,
          title: '頸後三角、頸叢與斜角肌',
          path: 'neck/03_posterior_triangle_plexus_3d.html',
          note: 'Erb\'s point・CN XI・斜角肌五層三明治',
          keywords: '頸後三角 枕三角 鎖骨上三角 斜角肌 膈神經 臂神經叢 posterior triangle scalene'
        },
        {
          id: '04', stage: 'Neck I｜骨架、筋膜與前後三角', color: 'amber', hex: '#f59e0b', countable: true,
          title: '頸前三角、舌骨肌與頸動脈',
          path: 'neck/04_anterior_triangle_carotid_3d.html',
          note: '四次三角・ECA 1-2-3・舌骨舌肌夾層・頸袢',
          keywords: '頸前三角 下頷下 頸動脈三角 舌骨肌 頸袢 anterior triangle carotid ansa'
        },
        {
          id: '05', stage: 'Neck II｜頸根部與內分泌層', color: 'emerald', hex: '#10b981', countable: true,
          title: '頸根部、椎前肌與交感幹',
          path: 'neck/05_root_of_neck_prevertebral_3d.html',
          note: '鎖骨下動脈三段・左右喉返不對稱・胸管・星狀節',
          keywords: '頸根部 鎖骨下動脈 喉返神經 交感神經幹 星狀神經節 root of neck'
        },
        {
          id: '06', stage: 'Neck II｜頸根部與內分泌層', color: 'emerald', hex: '#10b981', countable: true,
          title: '甲狀腺、副甲狀腺與氣管食道',
          path: 'neck/06_thyroid_parathyroid_trachea_3d.html',
          note: '三層臟器・下甲動脈×喉返神經・靜脈回流・氣切窗',
          keywords: '甲狀腺 副甲狀腺 氣管 食道 喉返神經 thyroid parathyroid trachea'
        },
        {
          id: '07', stage: 'Neck II｜呼吸與消化臟器層', color: 'violet', hex: '#a855f7', countable: true,
          title: '喉部軟骨、內在膜與聲帶力學',
          path: 'neck/07_larynx_skeleton_mechanics_3d.html',
          note: '9 塊軟骨・彈性圓錐・四態聲門裂・聲帶上下分界',
          keywords: '喉 聲帶 環甲肌 後環杓肌 彈性圓錐 larynx vocal fold'
        },
        {
          id: '08', stage: 'Neck II｜呼吸與消化臟器層', color: 'violet', hex: '#a855f7', countable: true,
          title: '咽部分區、咽縮肌與四大間隙',
          path: 'neck/08_pharynx_constrictor_gaps_3d.html',
          note: '雙門剖開・四大間隙穿行・梨狀窩・V2/IX/X 感覺',
          keywords: '咽 咽縮肌 梨狀窩 瓦氏環 四大間隙 pharynx constrictor'
        }
      ]
    },
    {
      id: 'vascular_lymph',
      name: '頭頸血流與淋巴',
      enName: 'Head & Neck Vascular & Lymphatics',
      icon: '🩸',
      accent: '#10b981',
      accentSoft: 'rgba(16, 185, 129, 0.14)',
      accentBorder: 'rgba(16, 185, 129, 0.45)',
      mnemonic: '上 2 ICA＋下 3 ECA・左胸管 C7 入左靜脈角',
      description: '貫穿頭顱與頸部的系統總覽：85 段全頭腦動靜脈動態血流（含威利氏環代償、危險三角逆流、鼻出血）＋ 53 項頭頸淋巴 Level I–VI、哨兵結與胸管流向。',
      storageKey: 'vasc_lymph_atlas_completed_v1',
      featuredIds: ['09', '10'],
      modules: [
        {
          id: '09', stage: '系統整合｜動靜脈血流', color: 'rose', hex: '#f43f5e', countable: true,
          title: '全頭頸與腦部動靜脈血流 3D（85 段）',
          path: 'vascular_lymph/09_head_brain_vascular_flow_3d.html',
          note: '✅ 自由混搭動靜脈（7 系統複選＋空白畫布＋4 組動靜脈配對＋搜尋批次增減）＋3 大臨床模擬',
          keywords: '血流 動脈 靜脈 ICA ECA ACA MCA PCA 鼻出血 Kiesselbach 危險三角 海綿竇 硬腦膜竇 vascular blood flow'
        },
        {
          id: '10', stage: '系統整合｜淋巴與動靜脈導軌', color: 'emerald', hex: '#10b981', countable: true,
          title: '頭頸部淋巴系統 Level I–VI（53 結構）',
          path: 'vascular_lymph/10_head_neck_lymphatics_3d.html',
          note: '✅ 解除圖層互鎖＋53 項結構即時搜尋批次顯示＋領圈／Level I–VI／胸管／Virchow 模擬',
          keywords: '淋巴 Level Virchow 胸管 右淋巴幹 靜脈角 扁桃腺 舌癌 lymphatics thoracic duct'
        }
      ]
    }
  ],
  upcomingRegions: [
    { name: '胸部（Thorax）', folder: 'thorax/', desc: '縱膈、心臟冠狀血管、肺根與肋間神經血管（預留位）' },
    { name: '腹部（Abdomen）', folder: 'abdomen/', desc: '腹膜腔網膜囊、腹腔幹／腸繫膜血管與後腹膜臟器（預留位）' },
    { name: '骨盆與四肢（Pelvis & Limbs）', folder: 'limbs/', desc: '臂／腰薦神經叢、關節力學與神經血管束（預留位）' }
  ]
};
