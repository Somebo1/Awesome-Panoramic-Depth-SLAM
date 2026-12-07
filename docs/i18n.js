/* Reviewed display translations. Research records and exports retain source wording. */
(() => {
  'use strict';
  const ui = {
    zh: {
      skip:'跳转到文献', home:'全景深度图谱首页', header:'开放的机器人视觉文献集', eyebrow:'从像素走向空间感知', hero:'看见完整的世界', subtitle:'全景、鱼眼与广视场的深度估计与定位建图研究', description:'从投影模型到深度尺度，从输入输出到代码证据。为机器人感知研究，找到值得读、能够复现的方法。', updating:'持续整理', evidenceMotto:'依据原始来源，明确保留未知项。', depth:'深度估计', slam:'定位与建图', entries:'项文献 · 附来源证据', filters:'研究分类与筛选', geometry:'相机模型', refine:'进一步筛选', year:'发表年份', allYears:'全部年份', scale:'尺度类型', allScales:'全部尺度', code:'代码状态', allCodes:'全部代码状态', released:'已发布', partial:'部分发布', unverified:'待核实', none:'未发现公开代码', favorites:'我的阅读收藏', reset:'重置筛选', sidebarNote:'分类可重叠。支持广视场不等于原生全景；度量尺度与深度定义分别记录。详情中保留待核实项。', research:'为机器人感知研究整理', reading:'阅读、比较、复现', export:'导出文献', exportCurrent:'导出当前筛选结果', json:'完整结构化数据', csv:'表格与分析', bib:'阅读清单草稿', search:'搜索文献', placeholder:'搜索方法、论文、输入输出、关键词…', sort:'排序方式', newest:'年份：由新到旧', oldest:'年份：由旧到新', byName:'名称：A → Z', view:'结果视图', cards:'卡片视图', table:'表格视图', papers:'篇文献', compareHint:'勾选方法，比较输入、输出与尺度', activeFilters:'当前筛选条件', empty:'没有符合条件的文献', emptyTip:'试试更短的关键词，或放宽相机、年份和代码筛选。', clearFilters:'清除筛选条件', footnote:'封面选取论文的方法概览或代表性结果，并注明来源、页码和图号；点击可放大阅读。收录表示研究相关性，性能、许可与复现条件以原文和官方仓库为准。BibTeX 为阅读清单草稿，投稿前请核对出版信息。', footer:'以证据连接研究', contribution:'数据与贡献 ↗', compare:'对比', clear:'清空', compareOpen:'横向比较', compareTitle:'方法对比', compareIntro:'按相同口径阅读输入输出；未知项保留原始状态。', closeCompare:'关闭对比', noscript:'此文献图谱需要 JavaScript 才能筛选和阅读。请启用 JavaScript，或在 GitHub 仓库中阅读数据文件。', collectionDepth:'深度估计文献集', collectionSlam:'定位、建图与里程计文献集', allRecords:'全部文献', updatePending:'待更新', unknown:'待核实', yes:'是', no:'否', notApplicable:'不适用', resultTotal:n=>`集合共 ${n} 篇`, selected:n=>`${n} 项已选`, removeFilter:s=>`移除筛选：${s}`, keyword:s=>`关键词：${s}`, missingData:'文献数据尚未载入', missingDataTip:'请检查 data/catalog.js 是否存在并正确加载，然后刷新页面。', missingLink:'尚未核实公开链接', removeFavorite:'取消收藏', addFavorite:'收藏', localFavorites:'本机阅读收藏', compareMethod:s=>`比较 ${s}`, summaryFallback:'查看论文详情、输入输出与证据链接。', venuePending:'发表信息待核实', paper:'论文', source:'发布入口', repo:'仓库', codeLink:'代码', details:'方法详情 ↗', limitCompare:'最多同时比较 4 个方法，请先取消一个已选方法。', closeDetail:'关闭文献详情', project:'项目', weights:'权重', summaryPending:'暂无研究摘要。', input:'模型输入', output:'模型输出', inputPending:'输入摘要待核实', outputPending:'输出摘要待核实', outputItems:'输出项', scaleCondition:'尺度来源与条件', depthDefinition:'深度定义', pose:'位姿输出', native:'原生全景支持', noNative:'否；参见输入假设', family:'方法族', license:'许可', verification:'验证范围', verifiedDate:'来源核查日期', metricDetail:'尺度详细状态', imu:'惯性信息', loops:'回环检测', system:'几何、尺度与复现条件', reproduction:'源码入口与环境', entry:'源码入口', environment:'运行环境', publication:'论文信息', authors:'作者', institutions:'机构', venue:'发表信息', displayYear:'展示年份', originalYear:'原始记录年份', yearRule:'年份口径', yearConvention:'优先采用已确认的正式发表年份，否则采用预印本或软件年份；具体版本见来源。', notes:'研究笔记与未知项', tags:'检索关键词', evidence:'证据与来源', originalSource:'原始来源', checked:'核查日期', evidencePending:'逐项证据待补充。请先查看上方论文与官方源码链接。', detailNote:'输入形状、单位及支持范围以对应版本的原文与官方实现为准。完整原始规格保留在结构化数据导出中。', saved:'★ 已收藏', saveReading:'☆ 加入阅读收藏', compared:'✓ 已加入对比', addCompare:'+ 加入对比', method:'方法', yearVenue:'年份与发表', camera:'相机模型', inputSpecs:'输入规格', outputSpecs:'输出规格', scaleDepth:'尺度与深度', readingCompare:'阅读与对比', official:'官方来源', noExport:'当前筛选没有可导出的文献。', exported:(n,ext)=>`已导出 ${n} 篇文献 · ${ext}`, sourceReview:'已阅读官方论文、代码或文档；未在本机复现。', partialReview:'已核对部分论文与官方发布信息；未在本机复现。', summarySpecs:'已核对的接口摘要', rawSpecs:'完整规格见导出的原始研究记录及官方实现。', sourceNumber:n=>`原始来源 ${n}`, language:'界面语言', illustration:'原创几何示意 · 非模型输出', fov:'360° 视场', spherical:'球面几何', focus:'重点'
    },
    en: {
      skip:'Skip to papers', home:'Panoramic Depth Atlas home', header:'An open robotics vision collection', eyebrow:'FROM PIXELS TO SPATIAL INTELLIGENCE', hero:'See the full picture', subtitle:'Depth estimation and SLAM for panoramic, fisheye and wide-FOV vision', description:'Explore projection assumptions, depth scale, model interfaces and code evidence. Find methods worth reading and practical to reproduce for robotics perception.', updating:'Updated', evidenceMotto:'Primary sources. Explicit unknowns.', depth:'Depth estimation', slam:'SLAM & odometry', entries:'entries · evidence linked', filters:'Categories & filters', geometry:'CAMERA GEOMETRY', refine:'REFINE COLLECTION', year:'Publication year', allYears:'All years', scale:'Scale type', allScales:'All scales', code:'Code status', allCodes:'All code statuses', released:'Released', partial:'Partially released', unverified:'Unverified', none:'No public source found', favorites:'My reading list', reset:'Reset filters', sidebarNote:'Categories may overlap. Wide-FOV support does not establish native panorama support. Metric scale and depth convention are tracked separately; unknowns remain explicit.', research:'CURATED FOR ROBOTICS RESEARCH', reading:'Read. Compare. Reproduce.', export:'Export papers', exportCurrent:'Export current results', json:'Full structured records', csv:'Tables & analysis', bib:'Reading-list draft', search:'Search papers', placeholder:'Search methods, papers, interfaces, keywords…', sort:'Sort results', newest:'Year: newest first', oldest:'Year: oldest first', byName:'Name: A → Z', view:'Results view', cards:'Card view', table:'Table view', papers:'papers', compareHint:'Select methods to compare input, output & scale', activeFilters:'Active filters', empty:'No papers match these filters', emptyTip:'Try a shorter keyword or broaden the camera, year and code filters.', clearFilters:'Clear filters', footnote:'Covers show a method overview or representative result from each paper, with source, page and figure attribution; click to enlarge. Inclusion reflects research relevance. Check the paper and official repository for performance, licensing and reproduction requirements. BibTeX is a reading-list draft; verify publication metadata before citing.', footer:'Connecting research through evidence', contribution:'Data & contributions ↗', compare:'Compare', clear:'Clear', compareOpen:'Compare methods', compareTitle:'Method comparison', compareIntro:'Read interfaces using consistent definitions; unknowns are preserved.', closeCompare:'Close comparison', noscript:'This atlas needs JavaScript for search and paper details. Enable JavaScript or read the records in the GitHub repository.', collectionDepth:'DEPTH COLLECTION', collectionSlam:'SLAM & ODOMETRY COLLECTION', allRecords:'All papers', updatePending:'Update pending', unknown:'Unverified', yes:'Yes', no:'No', notApplicable:'Not applicable', resultTotal:n=>`${n} in collection`, selected:n=>`${n} filters active`, removeFilter:s=>`Remove filter: ${s}`, keyword:s=>`Keyword: ${s}`, missingData:'The catalog has not loaded', missingDataTip:'Check that data/catalog.js exists and loads correctly, then refresh.', missingLink:'No verified public link', removeFavorite:'Remove from reading list', addFavorite:'Save', localFavorites:'Reading list on this device', compareMethod:s=>`Compare ${s}`, summaryFallback:'Open details for model interfaces and primary-source evidence.', venuePending:'Venue unverified', paper:'Paper', source:'Release', repo:'Repository', codeLink:'Code', details:'Method details ↗', limitCompare:'Compare up to 4 methods. Deselect one before adding another.', closeDetail:'Close paper details', project:'Project', weights:'Weights', summaryPending:'No research summary yet.', input:'Model input', output:'Model output', inputPending:'Input summary unverified', outputPending:'Output summary unverified', outputItems:'Outputs', scaleCondition:'Scale source & conditions', depthDefinition:'Depth convention', pose:'Pose output', native:'Native panorama support', noNative:'No; see input assumptions', family:'Method family', license:'License', verification:'Verification scope', verifiedDate:'Sources checked', metricDetail:'Detailed scale status', imu:'IMU / inertial data', loops:'Loop closure', system:'Geometry, scale & reproduction', reproduction:'Source entry points & environment', entry:'Source entry points', environment:'Runtime environment', publication:'Publication', authors:'Authors', institutions:'Institutions', venue:'Venue', displayYear:'Display year', originalYear:'First recorded year', yearRule:'Year convention', yearConvention:'Formal publication year when identified; otherwise preprint/software year. Check venue/version notes.', notes:'Research notes & unknowns', tags:'Search keywords', evidence:'Evidence & sources', originalSource:'Primary source', checked:'Checked', evidencePending:'Itemized evidence is pending. Start with the paper and official source links above.', detailNote:'Input shapes, units and support depend on the cited version and official implementation. Complete source specifications are retained in structured exports.', saved:'★ Saved', saveReading:'☆ Add to reading list', compared:'✓ Added to comparison', addCompare:'+ Add to comparison', method:'Method', yearVenue:'Year & venue', camera:'Camera model', inputSpecs:'Input specifications', outputSpecs:'Output specifications', scaleDepth:'Scale / depth', readingCompare:'Read / compare', official:'Official sources', noExport:'There are no papers to export for the current filters.', exported:(n,ext)=>`Exported ${n} papers · ${ext}`, sourceReview:'Official paper, source or documentation reviewed; no local reproduction.', partialReview:'Partial paper and official release metadata reviewed; no local reproduction.', summarySpecs:'Reviewed interface summary', rawSpecs:'Full specifications are available in exported source records and official implementations.', sourceNumber:n=>`Primary source ${n}`, language:'Interface language', illustration:'ORIGINAL GEOMETRY ILLUSTRATION · NOT MODEL OUTPUT', fov:'360° FIELD OF VIEW', spherical:'SPHERICAL GEOMETRY', focus:'FOCUS'
    }
  };
  const summaries = {
    da2_panorama:'SphereViT explicitly models spherical coordinates to predict scale-invariant panoramic distance end to end. Shape quality does not establish metric scale.',
    dap:'A metric panoramic depth foundation model spanning different distance ranges. Convert the released raw output and valid mask using the author’s documented convention.',
    mcpdepth:'Multi-cylinder projection, ring attention and depth fusion improve omnidirectional stereo. This uses physical multi-camera baselines, rather than a monocular panoramic prior.',
    pager:'A unified 2026 panoramic geometry model using DA3 across six cube faces, with scale-invariant depth, metric depth, normals and sky. Distinguish checkpoint variants and scale heads.',
    reper360:'Geometric guidance and self-modulation adapt perspective priors to panoramas. In-domain metric checkpoints and zero-shot scale-and-shift-invariant checkpoints have different scale semantics.',
    unidac:'Separates relative shape from spatially varying scale to predict metric distance across cameras. The evidence preserves the discrepancy between the paper’s shift and current code.',
    vggt_omega:'More efficient cross-frame information exchange extends multi-view geometry recovery. Track reproduction and in-the-wild checkpoints separately.',
    dac:'Maps known camera projections into a common ERP representation for zero-shot metric distance across fields of view. Calibration and projection conversion remain necessary.',
    depth_anything_3:'Recovers depth, cameras and geometry from one or multiple views. “Any-view” describes view relationships, rather than native panoramic projection support.',
    da360:'Scale-invariant depth for real panoramas with several model sizes. An EXR or PLY output alone does not establish distances in meters.',
    depth_pro:'Monocular metric depth and focal-length prediction emphasizing fine boundaries. It does not directly estimate a continuous camera trajectory.',
    dreamcube:'Synchronizes 2D diffusion across cube faces for RGB-D panorama generation and depth-model adaptation. Generated geometry is not a measured metric observation.',
    panda:'Adapts Depth Anything using labeled and unlabeled panoramas with spherical augmentation. Main released checkpoints are relative; metric fine-tuning is a separate capability.',
    rpg360:'Predicts cube-face depth and normals with perspective foundation models, then aligns structure and scale by graph optimization. Scale depends on the chosen backbone, including Metric3D.',
    st2_360d:'Turns one panorama into a virtual perspective video and uses video consistency to reduce patch-scale drift. The input is still a single frame, rather than temporal SLAM.',
    unidepth_v2:'Jointly predicts perspective metric geometry, camera representation and uncertainty. Its universal naming does not establish full-ERP support.',
    unik3d:'Uses generic rays and a spherical representation for metric point maps across camera types. “Distance” is radial range; “depth” denotes camera-axis Z.',
    vggt:'Joint multi-view prediction of cameras, depth and 3D geometry. A shared reconstruction frame still has scale gauge freedom and differs from continuous SLAM.',
    video_depth_anything:'Emphasizes consistency in long-video depth. Check relative and metric weights separately; video depth does not automatically provide SLAM poses.',
    depth_anything_v2:'A strong perspective relative-depth baseline with separate metric branches. Raw fisheye or ERP images are not established supported projections.',
    depth_anywhere:'Distills perspective foundation models into panoramic students such as UniFuse and BiFuse++, using unlabeled panoramas and random rotations. Scale depends on the student and checkpoint.',
    elite360d:'Combines ERP images with icosahedron points and lightweight attention for global spherical information. Task-specific trained depth weights remain unverified.',
    metric3d_v2:'Canonical camera normalization supports perspective metric depth and normals. Focal rescaling and dataset domain affect practical metric geometry.',
    bifuse_pp:'Fuses ERP and cubemap features in supervised and self-supervised variants. Record the source of scale for each training configuration separately.',
    hrdfuse:'Learns global ERP and local tangent-view depth distributions for panoramic dual-projection fusion. Official code exists; task weights remain unverified.',
    '360monodepth':'A high-resolution panorama baseline: predict tangent-view disparity, align globally and apply Poisson blending. The original MiDaS pipeline has no metric scale.',
    mode:'Uses four 360° cameras and multiple physical baselines, with Cassini-domain matching and depth fusion. This differs from multiple projections of one panorama.',
    omnifusion:'Reduces ERP distortion using tangent views and fuses spherical geometry with global context. Useful for studying local-view fusion and panoramic seams.',
    panoformer:'An indoor panoramic Transformer with tokens built on spherical tangent planes. Dataset-supervised accuracy is not an open-world metric guarantee.',
    unifuse:'Unidirectionally fuses ERP and cubemap features derived from the same panorama. Dual projection does not introduce a physical stereo camera.',
    odgsslam2026:'A 2026 native-ERP Gaussian SLAM system for tracking and mapping, with official source and a dedicated dataset.',
    p2uslam2026:'Models historical landmark and keyframe covariance to improve weak constraints under repeated wide-FOV observations. Complete source has not been released.',
    panoair2026:'A 2026 native-ERP visual-inertial SLAM system with hybrid features, panoramic loop closure and cross-time UAV dataset references.',
    panogsslam2026:'September 2026 preprint using spherical-area-weighted photometric loss, equal-area sampling and depth-guided Gaussian initialization. Scale and code availability remain qualified.',
    mast3rslam2025:'Dense SLAM with paired 3D point maps, optional calibration and loop closure. Absolute scale still needs separate validation.',
    okvis2x2025:'A 2025 extension combining visual-inertial SLAM with dense depth, LiDAR and GNSS, exporting causal and loop-corrected trajectories.',
    panoslam2025:'A naming trap: “Pano” means panoptic semantic and instance segmentation. Inputs are RGB-D, rather than a 360° panoramic camera.',
    '360orbslam2024':'Combines panoramic triangulation and learned depth completion with ORB-style SLAM, directly linking panoramic depth and localization.',
    dbafusion2024:'Tightly couples DROID-style dense visual bundle adjustment with IMU and other sensors, providing a reference for learned geometry and inertial fusion.',
    dpvslam2024:'Adds two loop-closure mechanisms to DPVO, enabling comparison between learned local odometry and a complete SLAM system.',
    monogs2024:'A monocular Gaussian SLAM reference with RGB-D and experimental stereo support. Rendering quality does not establish fast-motion tracking accuracy.',
    splatam2024:'Joint RGB-D tracking and Gaussian mapping, with scale supplied by input depth. Reliability after substituting monocular predictions needs separate evaluation.',
    dpvo2023:'Learns sparse patch correspondences and differentiable bundle adjustment as a comparatively lightweight learned visual-odometry reference.',
    goslam2023:'Combines full-history pose optimization, fast loop closure and implicit surface updates for globally consistent dense reconstruction.',
    lfvislam2023:'Wide-FOV visual-inertial SLAM supporting rays beyond 180° and behind the imaging plane. PAL annular images should be distinguished from ERP.',
    okvis2_2022:'Scalable visual-inertial SLAM using reversible marginalization and asynchronous large-loop optimization.',
    codevio2021:'Jointly updates visual-inertial states and local dense depth through compact, optimizable depth codes.',
    droidslam2021:'A classic learned dense-correspondence and differentiable-BA system for mono, stereo and RGB-D, serving as a baseline for later learned SLAM.',
    orbslam3_2021:'A multi-map visual and visual-inertial SLAM baseline for mono, stereo and RGB-D. Fisheye support does not imply direct ERP processing.',
    basalt2020:'Connects local VIO and global mapping through nonlinear factor recovery; a useful wide-FOV inertial-localization baseline.',
    d3vo2020:'Integrates learned depth, pose and uncertainty into direct monocular odometry to study the coupling of depth priors and motion optimization.',
    omnislam2020:'Multi-fisheye stereo-depth-assisted odometry with loop closure and TSDF fusion. Its hardware differs from monocular ERP systems.',
    openvins2020:'A filter-based visual-inertial estimation platform for synchronization, calibration and localization baselines. The core has no global loop closure.',
    stella_vslam:'A practical traditional sparse-SLAM starting point with direct ERP support, map persistence and relocalization.',
    vinsfusion2019:'Supports monocular-inertial, stereo-inertial and stereo-only estimation to evaluate sensor fusion and loop-closure benefits.',
    svo_pro:'Semi-direct odometry for fisheye and catadioptric cameras, with optional inertial backend, global bundle adjustment and loop closure.'
  };
  // Compact Chinese interface/specification notes are reviewed separately from the
  // verbatim English source records. No automatic translation runs in the browser.
  // [input, output, scale conditions, research notes]
  const zhRecords = {
    da2_panorama:['单张 360°×180° 等距柱状投影（ERP）RGB；可选天空或有效区域掩码。','稠密 H×W 径向距离；每次预测仍有一个未知的全局尺度。','全局正比例尺度未知；评测时与真值对齐不代表推理结果具有米制单位。',['可用来对照 DAP 的几何形状与公制结果。','论文报告 512×1024 下存在接缝和细节损失。','推理中的嵌套引号 f-string 需要 Python 3.12；不能假定原始代码兼容 3.10。']],
    dap:['单张完整 ERP RGB；无需运动、位姿或 IMU。','原始 NPY 为 H×W float32 归一化公制距离；当前发布权重按作者 issue #4 转换：R_m=100×raw。','学习得到公制先验。原始存储采用 100 米尺度；100 米无效哨兵必须排除。100 米和 10 米 PNG 仅用于可视化。',['优先审计输出适配器，再进行 ERP 深度复现。','depth2point.py 在判断整数类型前已转换为浮点，部分归一化分支无法执行；不能直接用 PNG 安全恢复公制点云。','100 米规则仅对应当前发布配置与权重。官方 README 提供权重入口，未完成权重下载与推理。']],
    mcpdepth:['多台经过标定的全景相机，具有真实的立体基线。','立体视差图及融合后的全向深度。','已知物理立体基线提供公制尺度；不是单图学习的公制先验。',['正式研讨会标题增加 Practical，预印本与仓库对应同一工作。','已核实 MCPDepth_disparity_Deep360.tar 与 MCPDepth_fusion_Deep360.tar 发布文件。']],
    pager:['单张 ERP RGB；论文同时训练透视图像。','统一权重输出 ERP 尺度不变深度、公制深度及天空掩码；模型还讨论法线。','统一权重分别采用尺度不变与学习公制尺度分支；仅公制权重采用直接公制预测头。自动室内外 CLIP 路由是投稿后的更新。',['论文公制评测按数据集指定室内或室外尺度头，默认自动路由属于后续发布行为。','输出高分辨率 ERP 不会增加固定六面网络输入的真实细节。','官方代码与权重已提供。']],
    reper360:['单张 ERP RGB，配合同图生成的立方体投影引导。','公制权重输出 ERP 公制深度；零样本 SSI 权重输出归一化 [0,1] 深度。','Matterport3D 与 Stanford2D3D 公制模型和合成数据零样本 SSI 模型分开发布。SSI 评测采用尺度与偏移对齐。',['--depth-type metric 只能配合公制权重使用；官方 SSI 推理跳过点云导出。','项目接收与发布状态已超出最初预印本摘要的信息。','已核实代码及权重链接。']],
    unidac:['单张 RGB 的规范 ERP 区域；需经纬范围、纬度网格及有效或注意力掩码。','规范 ERP 下 B×1×H×W 的米制欧氏径向距离。','论文为 Rm=S⊙Rrel+t；当前公开主分支观测到 Rm=S⊙中位数归一化 Rrel，没有显式 +t。权重与配置对应关系仍待核实。',['适合重点阅读相机几何与局部尺度误差。','论文与代码的显式偏移差异必须保留。','学习局部尺度图不等于 VIO 可观测的公制尺度测量。尚未在当前 GPU 测试。']],
    vggt_omega:['N 张 RGB 图像或视频帧。','深度、深度置信度和位姿编码 pose_enc。','未核实公制尺度声明；按重建的任意公共全局尺度处理。',['基准测试应采用 2026 年 9 月的 416-Reproduction 权重；512 in-wild 明确不用于基准。','项目与仓库记录的发布日期分别为 9 月 18 日和 9 月 8 日。','未核实可公平比较的运行时间或显存条件。']],
    dac:['单张 RGB；相机参数或射线查找表，以及有效区域掩码。','规范 ERP 中 B×1×H×W 米制欧氏径向距离；原相机结果需重投影。','学习公制米制先验，受数据域影响；室内和室外权重分开。',['正确标定后可作为原始鱼眼公制基线。','跨相机适配不代表非中心拼接相机在物理上成为中心相机。','自定义算子及旧版 PyTorch 增加 Windows 原生复现难度。']],
    depth_anything_3:['一张或多张 RGB，张量 B×N×3×H×W。','Prediction.depth 为 N×H×W；相机与几何输出取决于模型变体。','Any-view 通常有任意公共尺度；Metric-Large 需 focal_pixels×net_output/300，Nested 已为米。已知公制位姿对齐也可提供尺度。',['区分相机坐标 Z 与单位射线径向距离。','缩放图像时必须同步缩放内参 K；单目公制分支需要焦距换算。','完整 ERP 未验证；采用切平面视图时须记录虚拟外参。几何榜单优势不是腕部 VIO 精度结果。']],
    da360:['单张完整 2:1 ERP RGB。','pred_disp 为尺度不变视差；test.py 取倒数得到径向深度，再除以每张图像的最小值。','尺度不变结果，不是公制；测试时的归一化又引入逐图尺度。',['2026 年 9 至 10 月已发布演示与数据，旧的代码不可用判断已过时。','原 Insta360-Research-Team 仓库重定向至 antigravity-tech。','可用来研究接缝感知解码与偏移；不提供位姿。项目直连获取失败时使用已验证代码入口。']],
    depth_pro:['单张 RGB；可选像素焦距。','H×W 米制深度及估计的像素焦距。','学习公制先验，依赖焦距。',['可作为高细节透视公制基线。','不提供时序一致性或运动估计；不能从标题推断实际公制精度。','官方模型卡注明发布权重为重新训练的参考实现，与论文性能不完全一致。']],
    dreamcube:['生成任务使用单视图条件和文本；深度适配使用同步透视模型处理 RGB 全景。','RGB-D 立方体或 ERP 生成结果，以及同步深度估计变体。','扩散生成几何不能当作测量的公制深度；Marigold 式适配通常保留相对或仿射歧义，除非单独标定。',['网站和仓库宣布模型发布，但官方模型卡称当前权重仅用于基本检查，最终权重后续发布。','归为生成与适配研究，不能直接视作可替换的公制传感器。']],
    panda:['单张 ERP RGB；视频脚本对每帧独立估计。','B×1×H×W 归一化相对深度，官方范围 0–1。','主预训练权重为相对深度；独立公制微调目录代表另一种能力。',['可用作相对全景基线和增强策略参考。','run_image 把预测归一化成 8 位 PNG；定量评测应截取原始张量。','视频接口不证明跨帧几何一致性。']],
    rpg360:['单张 ERP RGB。','图优化后的 ERP 深度和法线；可由径向距离生成点几何。','取决于上游基础模型。相对模型仍有尺度歧义；Metric3D 变体继承可能出错的学习公制先验。图一致性不提供测量尺度。',['与全景 SfM 或特征匹配实验紧密相关，但不是完整在线 SLAM。','无需专门训练的原生权重；上游深度和法线模型的许可与权重条件仍适用。']],
    st2_360d:['将单张 ERP 转为合成的透视视图序列；不是相机采集的真实时序视频。','合并的 ERP 深度图。','继承所选视频深度骨干的尺度；虚拟视图排序和空间一致性不会提供公制尺度。',['已核实论文和项目元数据，未确认官方代码或权重链接。','免训练的全景适配与免训练的基础模型是不同概念。']],
    unidepth_v2:['单张 RGB。','公制 Z 为 B×1×H×W；点图为 B×3×H×W；径向距离由点范数得到。','学习得到的米制尺度先验。',['可作为透视公制及置信度对照。','显式跨相机实验优先参考 UniK3D。','不输出位姿。']],
    unik3d:['单张 RGB，C×H×W 或 B×3×H×W。','相机坐标米制点图 B×3×H×W；distance=点图范数，B×1×H×W；depth 为 Z。','学习得到的米制尺度先验。',['适合比较已知标定与预测相机射线。','单相机点图没有设备运动输出。','完整球面结果不能直接套用 README 中含混的 depth 名称。']],
    vggt:['N 张重叠 RGB，B×S×3×H×W；允许单帧。','depth 为 B×S×H×W×1；depth_conf 为 B×S×H×W，并可输出相机几何。','任意公共全局尺度；训练归一化平均点距离，不代表物理米。',['无 IMU，也不保证公制尺度；相机输出不等于连续腕部轨迹。','2026 年 5 月显存相关修复使旧显存数值可能过时。','VGGT-Ω 为单独收录的 2026 更新。']],
    video_depth_anything:['RGB 视频窗口；离线示例为 32 帧，并有实验性流式缓存。','T×H×W 深度序列；相对权重与独立公制权重分开。','主模型为相对深度；另有 2025 年基于 VirtualKITTI 和 IRS 训练的公制模型。',['时间平滑不等于刚性多视图一致性，也不保证位姿改善。','报告的 ScanNet δ1 从离线 0.926 降至流式 0.836，不能混用精度。','项目三维演示先用 MoGe 首帧估计相机和仿射尺度偏移；不是 VDA 单独具备的能力。']],
    depth_anything_v2:['单张 RGB。','H×W 相对深度或类似逆深度的标量，不是米。','主权重为相对深度；独立公制分支分别在 Hypersim 室内或 Virtual KITTI 室外微调。',['可作为快速透视对照，不能直接将完整 ERP 当作已标定输入。','run_video.py 逐帧推理，不做时序融合。','没有腕部位姿精度证据。官方 Giant 权重仍标为即将发布，配置存在不等于权重已发布。']],
    depth_anywhere:['推理使用单张 ERP RGB；训练使用有标注与无标注全景，立方体教师视图由同图产生。','所选全景学生的 ERP 深度图；语义随学生而定。','取决于学生及权重：数据集监督深度与仿射不变透视蒸馏混合，不能假定每个配置均为公制。',['这是支持多个全景学生的训练框架，不是单一通用架构。','README 中的预训练链接已核实，未实际执行权重推理。']],
    elite360d:['单张 ERP RGB，以及由同图生成的二十面体点集。','ERP 深度图。','采用室内数据集监督尺度；未验证开放域公制基础模型能力。',['checkpoints 目录中的 ResNet18/34 文件仅为骨干初始化，不能证明任务深度权重发布。','效率比较必须统一骨干、分辨率、数值精度和硬件。']],
    metric3d_v2:['单张 RGB，加用于公制换算的已标定焦距或内参。','公制 Z 深度；支持的模型还输出三通道法线及置信度通道。','规范焦距重缩放后才得到公制值，原始规范输出不能未经转换直接当米。',['可作为透视公制深度和法线对照。','切平面视图需使用正确的虚拟焦距并做转换。','不输出位姿。论文中 DROID 加深度虽改善平移漂移，但 KITTI 00 旋转漂移由 0.29 增至 0.37 度/100米，不是腕部精度保证。']],
    bifuse_pp:['深度推理为单张 ERP；自监督训练使用相邻视频帧、位姿与重投影。','单张 ERP 深度图，监督和自监督模式分开。','监督权重继承数据集尺度；缺少已知运动时，单目自监督尺度存在歧义。',['比较时显式区分监督与自监督。','训练中的自运动估计不证明可部署的 SLAM 轨迹输出。']],
    hrdfuse:['单张 ERP RGB 及同图生成的切平面图块。','ERP 深度图。','室内监督数据集尺度；接入几何系统前仍需审计单位与深度定义。',['仓库由第一作者主页链接，当前 README 几乎没有复现指南。','论文比较采用数据集特定训练，不能解释为通用公制迁移。','代码已公开，任务预训练权重待核实。']],
    '360monodepth':['单张 ERP RGB。','ERP 球面视差，即径向距离的倒数；由此导出相对深度。','原始 MiDaS 流程为带仿射歧义的逆深度。跨图块对齐只消除分块不一致，不恢复公制尺度。',['可参考 2K/4K 投影与拼接流程，每张全景需多次透视预测和优化。','C++ 的 Ceres/Eigen 绑定增加安装工作；更换骨干会改变实验，并不会自动消除视差歧义。']],
    mode:['多台同步 360° 相机；论文使用正方形刚架上的四相机和六组立体对。','立体视差、置信度及融合的全向深度。','公制几何来自真实标定基线单位；仍受匹配与标定误差影响。',['必须具备物理多相机采集和标定，不能直接作为单目模型推理。','旧版球面卷积需要自定义编译。已提供代码与权重链接。']],
    omnifusion:['单张 ERP RGB，配合同图生成的切平面视图。','融合 ERP 深度；官方评测可以保存点云。','监督数据集深度尺度；官方发布未证明广泛零样本公制迁移。',['预训练权重与模型、数据集绑定，官方仓库有预训练说明。','切平面共享一个相机中心，不构成立体基线。']],
    panoformer:['单张 ERP RGB。','H×W 的 ERP 深度图。','室内监督数据集尺度；未证明零样本公制泛化。',['可作为几何感知 Transformer 的历史基线。','未核实的预测单位不能直接写成米。']],
    unifuse:['单张 ERP RGB 及由同一图像确定性生成的立方体投影。','与 ERP 对齐的 B×1×H×W 深度；监督权重绑定数据集尺度和范围。','遵循监督数据集的深度定义；不能据此保证开放域公制精度。',['适合作为领域基线，开放域实验优先级低于基础模型。','同一场景图的两种投影不构成真实立体基线。']],
    odgsslam2026:['等距柱状 RGB 或 RGB-D 全景序列。','相机轨迹与可渲染的三维高斯地图。','单目 RGB 有尺度歧义；公制 RGB-D 输入可提供尺度。',['渲染效果不能证明全局回环或快速运动鲁棒性；需核对 ERP 拼接与 RGB-D 定义。','官方源码、数据集和 CVPR 论文已提供。']],
    p2uslam2026:['单目 PAL/Taylor 或 Kannala–Brandt 鱼眼序列。','轨迹、稀疏地图，以及考虑协方差的跟踪、局部 BA、回环与地图复用。','纯单目视觉尺度存在歧义；所提方法无 IMU。',['官方仓库仅含 README 和图片，没有完整源码。','Taylor 或 KB 模型支持不是原生 ERP 支持。']],
    panoair2026:['完整 ERP 帧和同步 IMU；需要相机与 IMU 的外参、时间标定。','视觉惯性状态、稀疏地图，以及全景回环校正轨迹。','在可观测条件下由 IMU 融合提供公制尺度。',['官方 README 宣称数据与标定可从 Drive 下载；估计器源码仍在整理，预计未来数月发布。归档内容、单独数据许可与检查点未核验。','无人机结果不是腕部高精度定位验证。']],
    panogsslam2026:['单目 ERP 序列；使用预训练全景深度初始化地图，论文引用 BiFuse。','相机位姿与高斯地图。','论文采用轨迹对齐来处理尺度歧义；学习深度初始化不证明绝对公制尺度。',['预印本承诺后续公开代码，未明确验证回环。','重采样视场及 ATE 对齐方式会影响比较。']],
    mast3rslam2025:['单目 RGB 序列；标定可选，假定通用中心相机；先验原始训练以针孔图像为主。','H×W×3 配对点图、内部置信度与匹配特征，连续位姿、稠密地图、回环和重定位。','Sim(3) 优化处理图对之间的尺度不一致，轨迹评测使用尺度对齐；公制权重不保证全局轨迹公制。',['通用中心相机公式不代表完整 ERP 已可直接运行。','官方源码和骨干模型已提供。']],
    okvis2x2025:['已标定相机与 IMU；可选 RGB-D、学习立体或 MVS 深度、LiDAR、GNSS。','因果、最终和 BA 轨迹 CSV，以及体素子地图与 PLY 网格。','公制融合状态受已标定深度、LiDAR 或 GNSS 配置约束。',['标定融合不代表可以任意替换为单目预测深度。','ERP 载入与相机模型未核实；官方有数据集配置。']],
    panoslam2025:['透视 RGB-D 序列和二维全景分割（语义与实例）预测。','相机跟踪、几何高斯地图，以及三维语义与实例标签。','输入 RGB-D 提供公制尺度。',['Pano 代表全景分割 Panoptic，而非 360° 全景投影。','官方仓库仅 README，未核实完整代码或许可。']],
    '360orbslam2024':['单目 ERP 全景；稀疏三角化深度输入学习补全模块。','轨迹、稀疏地图与稠密补全的全景深度。','学习补全在实验中减少尺度漂移，但不保证任意场景的公制尺度。',['未确认完整官方代码和权重。','合成场景结果不是腕部定位精度验证。']],
    dbafusion2024:['图像、内参、同步 IMU 及相机惯性标定；可选 GNSS、轮速，代码也声明支持双目与 RGB-D。','实时导航文本、关键帧位姿与 pkl 点云，以及公制视觉惯性状态。','IMU 提供尺度；GNSS 可约束漂移和地理参考，但纯 VIO 模式并非必须。',['稠密重投影主要采用针孔模型；未确认原生 ERP 或完整全局回环。','官方源码已提供。']],
    dpvslam2024:['已标定单目针孔 RGB。','全局校正的轨迹与稀疏图块几何。','单目视觉尺度存在歧义。',['未验证原生 ERP 或鱼眼支持；速度和显存依赖发布配置。','官方实现在 DPVO 仓库中。']],
    monogs2024:['已标定的单目或 RGB-D 透视图像；双目为实验性支持。','相机位姿、稠密高斯地图及渲染的 RGB 和深度。','单目为任意尺度；RGB-D 或双目尺度来自标定输入。',['README 建议初始 BA 完成前避免剧烈运动。','局部关键帧优化不等于明确的全局回环；无原生 ERP 支持。']],
    splatam2024:['未知位姿的 RGB-D 帧与相机内参；输入为真实或合成深度，而不是默认可靠的单目公制先验。','相机轨迹、稠密三维高斯地图、渲染色彩和深度，以及 PLY 高斯点。','由输入 RGB-D 的深度提供公制尺度。',['无原生 ERP 或明确的全局回环。','渲染质量不证明快速运动跟踪鲁棒性。官方代码已提供。']],
    dpvo2023:['带针孔内参的已标定单目 RGB。','六自由度轨迹与稀疏图块逆深度结构。','单目几何仅确定到一个未知尺度。',['原始 DPVO 是视觉里程计；明确的回环能力属于 DPV-SLAM 扩展。','无原生 ERP 支持，官方代码与模型已提供。']],
    goslam2023:['已标定单目、双目或 RGB-D 透视序列。','全局优化轨迹和神经隐式表面或网格。','单目尺度有歧义；双目或 RGB-D 可以提供公制尺度。',['原生 ERP 与鱼眼未核实；神经地图质量与跟踪鲁棒性不同。','仓库仍在开发，已提供代码和训练模型链接。']],
    lfvislam2023:['已标定超广角或 PAL 图像，包含负半平面射线，并需要 IMU。','视觉惯性轨迹、稀疏地图，以及论文中的姿态引导全景回环校正。','可观测的 IMU 融合提供公制尺度。',['PAL 环形图不等于 ERP。','README 称回环后续更新，须区分论文能力与代码完整性。']],
    okvis2_2022:['已标定单目、双目或多相机视觉流，以及 IMU。','因果轨迹、全局优化惯性轨迹与稀疏地图。','在可观测和标定条件下，惯性或立体约束提供尺度。',['无原生 ERP 验证。','因果位姿不同于异步回环优化结果，官方作者实现已公开。']],
    codevio2021:['已标定 RGB 单目视频、IMU、VIO 的稀疏深度或特征，以及学习的 CVAE 深度模型。','视觉惯性状态轨迹和通过紧凑深度码优化的局部稠密深度。','惯性 VIO 提供公制状态；学习深度码与状态联合更新。',['无原生 ERP。','论文存在不代表可部署实现已验证；完整官方源码和权重待核实。']],
    droidslam2021:['已标定单目、双目或 RGB-D 序列；原始系统无 IMU，仓库主要使用针孔内参及可选畸变。','相机轨迹和稠密逆深度重建；内部学习稠密对应与权重。','单目视觉有尺度歧义；标定立体基线或 RGB-D 可提供公制尺度。',['针孔重投影不能直接输入 ERP。','非局部优化不同于明确的地点识别；官方源码与模型可用。']],
    orbslam3_2021:['单目、双目、RGB-D 视觉模式；单目或双目惯性模式；支持已标定针孔或鱼眼，惯性模式需 IMU。','相机与关键帧轨迹、稀疏地图、重定位及多地图。','纯单目视觉有尺度歧义；双目、RGB-D 或可观测惯性模式可提供公制尺度。',['Kannala–Brandt 鱼眼支持不证明原生 ERP 支持。','官方源码已公开；IMU 是否使用取决于传感器模式。']],
    basalt2020:['已标定双目或广角相机与 IMU；也提供纯视觉里程计模式和相机工具。','视觉惯性状态、稀疏路标及基于因子恢复的全局地图。','依赖已标定双目或惯性测量的可观测性。',['完整 ERP 未核实；局部 VIO 与全局因子恢复建图需区分。','不能默认任意多相机均可部署；官方 GitLab 与 GitHub 镜像可用。']],
    d3vo2020:['推理使用已标定单目视频；自监督训练使用双目或时序视频；无需 IMU。','预测深度、相对位姿、光度不确定性或亮度相关参数，以及直接法 VO 轨迹和局部几何。','学习公制先验来自已标定立体训练；域迁移与尺度鲁棒性需评测。',['完整原始代码与权重未确认。','需注意针孔投影与训练域限制，已提供论文和项目页。']],
    omnislam2020:['已标定宽基线多鱼眼立体刚架，覆盖 360° 观测范围。','刚架轨迹、学习的全向立体深度与稠密 TSDF 地图。','已知刚架立体基线提供公制尺度。',['已标定的 360° 刚架不同于单台拼接 ERP 相机。','完整官方源码和权重未确认。']],
    openvins2020:['单目或同步双目图像、相机模型和 IMU；需要图像与 IMU 时间戳、时空标定及噪声参数。','IMU 六自由度位姿、速度、陀螺仪与加速度计偏置、协方差、稀疏特征及可选标定状态。','充分激励且非退化运动下，惯性测量提供公制尺度；全局平移和偏航规范自由度仍存在。',['核心估计器为 VIO，无全局回环。','等距鱼眼不等于 ERP；官方源码和文档可用。']],
    stella_vslam:['已标定单目、双目或 RGB-D；支持透视、鱼眼与等距柱状相机模型。','稀疏地图、相机与关键帧轨迹、重定位以及可复用的保存地图。','单目视觉仅有任意尺度；双目或 RGB-D 尺度来自标定输入。',['ERP 支持不代表单目公制；IMU 接入仍为未来工作。','历史 OpenVSLAM 许可存在问题，应采用当前维护版本。社区分支有源码和 ERP 示例。']],
    vinsfusion2019:['单目加 IMU、双目加 IMU 或纯双目；支持针孔、Mei 或等距标定，可选 GPS。','VIO 或 VO 轨迹，可选视觉回环校正及 GPS 全局融合。','已知立体基线或可观测惯性融合提供尺度。',['Mei 或等距相机支持不等于 ERP。','关联论文是 VINS-Mono，并非单独的 VINS-Fusion 论文；官方代码有可选融合节点。']],
    svo_pro:['单目或双目的透视、鱼眼或折反射图像；视觉惯性模式需要 IMU。','VO 或 VIO 轨迹、稀疏全局地图，可选 iSAM2、全局 BA 和回环。','纯单目 VO 有尺度歧义；双目或可观测视觉惯性模式提供公制尺度。',['相机支持不代表原生 ERP。','未认定存在单一独立的 SVO Pro 论文；官方 RPG 开源实现可用。']]
  };
  const families = {
    depth_and_geometry:'深度与三维几何', multi_view_stereo:'多视图立体深度', monocular_depth:'单目深度', generative_rgbd_and_depth_adaptation:'RGB-D 生成与深度适配',
    'panoramic Gaussian SLAM':'全景高斯定位与建图','uncertainty-aware wide-FoV feature SLAM':'不确定性感知广视场特征法定位建图','panoramic hybrid-feature visual-inertial SLAM':'全景混合特征视觉惯性定位建图','foundation-model dense SLAM':'基础模型稠密定位建图','multi-sensor visual-inertial dense SLAM':'多传感器视觉惯性稠密定位建图','panoptic Gaussian RGB-D SLAM':'全景分割高斯 RGB-D 定位建图','panoramic feature / learned completion SLAM':'全景特征与学习补全定位建图','learned dense multi-sensor VIO':'学习型稠密多传感器视觉惯性里程计','learned sparse patch SLAM':'学习型稀疏图块定位建图','Gaussian visual SLAM':'高斯视觉定位建图','RGB-D Gaussian SLAM':'RGB-D 高斯定位建图','learned sparse patch VO':'学习型稀疏图块视觉里程计','learned dense SLAM / neural implicit mapping':'学习型稠密定位与神经隐式建图','wide-FoV visual-inertial SLAM':'广视场视觉惯性定位建图','optimization visual-inertial SLAM':'优化式视觉惯性定位建图','learned depth-code VIO':'学习型深度码视觉惯性里程计','learned dense SLAM':'学习型稠密定位建图','feature visual / visual-inertial SLAM':'特征法视觉或视觉惯性定位建图','optimization VIO / mapping':'优化式视觉惯性里程计与建图','hybrid learned direct VO':'学习与直接法混合视觉里程计','omnidirectional multi-camera depth-assisted SLAM':'全向多相机深度辅助定位建图','filter VIO':'滤波式视觉惯性里程计','feature visual SLAM':'特征法视觉定位建图','optimization multi-sensor VIO / SLAM':'优化式多传感器视觉惯性定位建图','semi-direct VO / visual-inertial SLAM':'半直接视觉里程计与视觉惯性定位建图'
  };
  const licenses = {
    da2_panorama:{code:'Apache-2.0',weights:'官方模型已发布；再次分发前应核对独立模型卡条款。'},
    dap:{code:'CC-BY-NC-4.0（2026-10-17 核对官方 LICENSE）；不是 MIT。',weights:'官方权重入口已核实，独立模型卡条款待核实；DINOv3 上游条款另计。'},
    mcpdepth:{code:'BSD-3-Clause',weights:'已发布 Deep360 匹配与融合权重归档，独立权重条款待核实。'},
    pager:{code:'Apache-2.0',weights:'CC-BY-NC-4.0；数据集采用各自许可。'},
    reper360:{code:'Apache-2.0；上游 Depth Anything V2 组件条款仍适用。',weights:'独立权重条款待核实；还需遵守上游骨干条款。'},
    unidac:{code:'MIT',weights:'未观察到 HF 模型卡显式权重许可；DINOv3 上游条款另计。'},
    vggt_omega:{code:'VGGT Omega 自定义许可；应阅读 LICENSE，不能归为 Apache 或 MIT。',weights:'官方 HF 模型卡为 fair-noncommercial-research-license；需接受受限访问协议并提供联系信息，尚未申请。'},
    dac:{code:'MIT',weights:'官方提供下载，独立权重条款待核实。'},
    depth_anything_3:{code:'Apache-2.0',weights:'Small/Base、Mono-Large、Metric-Large 为 Apache-2.0；Any-view Large/Giant 与 Nested 为 CC-BY-NC-4.0；有更新时优先核对 -1.1。'},
    da360:{code:'MIT；Depth Anything V2 依赖条款另计。',weights:'官方 hljiang/DA360 模型卡标注 Apache-2.0；仍需核查上游与各权重兼容性。'},
    depth_pro:{code:'Apple 自定义软件许可及组件声明。',weights:'apple-amlr；与代码许可不同，应核对模型卡。'},
    dreamcube:{code:'待核实，未确认顶层源码许可。',weights:'HF 模型卡标注 Apache-2.0；上游扩散模型条款可能仍适用。'},
    panda:{code:'Apache-2.0',weights:'Small/Base/Large 提供链接；独立权重条款待核实，骨干条款也需核查。'},
    rpg360:{code:'待核实',weights:'待核实；使用上游模型权重及各自条款。'},
    st2_360d:{code:'待核实',weights:'待核实'},
    unidepth_v2:{code:'源码头部为 CC-BY-NC-4.0。',weights:'需分别核对各 HF 模型卡条款。'},
    unik3d:{code:'LICENSE 与源码为 CC-BY-NC-SA-4.0；README 的 BY-NC-4.0 简写存在不一致。',weights:'未观察到官方 HF 模型卡的独立许可。'},
    vggt:{code:'2025-07-29 起采用允许部分商业使用的 VGGT 自定义许可，存在排除条款。',weights:'原始 VGGT-1B 为非商业；VGGT-1B-Commercial 是独立受限访问权重和许可。'},
    video_depth_anything:{code:'Apache-2.0',weights:'README：Small 为 Apache-2.0，Base/Large 为 CC-BY-NC-4.0；公制模型卡需另外核对。'},
    depth_anything_v2:{code:'Apache-2.0',weights:'Small 为 Apache-2.0；Base/Large/Giant 为 CC-BY-NC-4.0；公制变体需逐卡核查。'},
    depth_anywhere:{code:'Apache-2.0',weights:'官方 Google Drive 权重链接存在，独立权重条款待核实。'},
    elite360d:{code:'待核实；未确认仓库许可。',weights:'仅确认通用 ResNet 初始化文件，未确认 Elite360D 深度任务权重。'},
    metric3d_v2:{code:'BSD-2-Clause',weights:'独立条款待核实；官方 README 要求商业用途联系作者。'},
    bifuse_pp:{code:'MIT',weights:'README 声称代码和模型均为 MIT，未单独检查下载条款。'},
    hrdfuse:{code:'MIT',weights:'待核实；公开 README 简略，未确认任务预训练下载。'},
    '360monodepth':{code:'MIT',weights:'使用独立许可的上游 MiDaS 或 BoostingMonocularDepth 权重，无需原生训练权重。'},
    mode:{code:'BSD-3-Clause',weights:'README 链接 ModeDisparity、ModeFusion、ModeFusion_soiled；独立条款待核实。'},
    omnifusion:{code:'MIT',weights:'官方 README 提供预训练评测模型，独立权重条款待核实。'},
    panoformer:{code:'本次未核实 SPDX 标识。',weights:'官方预训练链接及独立条款仍需检查。'},
    unifuse:{code:'MIT（已检查官方 LICENSE）。',weights:'待核实'},
    odgsslam2026:'仅限非商业学术研究；适用 Imperial MonoGS 的 LICENSE.md。',
    p2uslam2026:'待核实；未确认完整源码或许可。',
    panoair2026:'官方仓库声明 GPL-3.0；估计器源码仍待发布。单独数据许可未核实。',
    panogsslam2026:'待核实',
    mast3rslam2025:'代码为 CC BY-NC-SA 4.0；权重另受 naver/mast3r 的 CHECKPOINTS_NOTICE 约束。',
    okvis2x2025:'BSD-3-Clause；模型和依赖条款另计。',
    panoslam2025:'待核实；官方仓库仅 README。',
    '360orbslam2024':'待核实',
    dbafusion2024:'代码为 GPL-3.0；DROID 权重及依赖条款另计。',
    dpvslam2024:'代码为 MIT；模型和依赖条款另计。',
    monogs2024:'仅限非商业学术研究；需核对 Imperial LICENSE.md 与依赖声明。',
    splatam2024:'主代码为 BSD-3-Clause；高斯光栅化依赖条款另计。',
    dpvo2023:'代码为 MIT；模型条款按发布渠道核对。',
    goslam2023:'待核实；复用前需审计代码、依赖与模型条款。',
    lfvislam2023:'GPL-3.0',okvis2_2022:'BSD-3-Clause',codevio2021:'待核实',
    droidslam2021:'代码为 BSD-3-Clause；权重条款需核对发布渠道。',
    orbslam3_2021:'代码为 GPL-3.0',basalt2020:'BSD-3-Clause',
    d3vo2020:'完整原始实现及权重许可待核实。',
    omnislam2020:'待核实；完整官方实现未确认。',
    openvins2020:'代码与文档为 GPL-3.0。',
    stella_vslam:'当前代码为 BSD-2-Clause；README 认为 0.3 以前的废弃版本属于 GPL 衍生。',
    vinsfusion2019:'GPL-3.0',
    svo_pro:'GPL-3.0；保留 OKVIS 后端声明，商业用途见 README 联系方式。'
  };
  const environments = {
    da2_panorama:'官方测试：Ubuntu 20.04、Python 3.12、CUDA 12.2、RTX 3090；xformers 0.0.28.post2。',dap:'官方 Python 3.12；测试 torch 2.7.1、torchvision 0.22.1，要求 torch>2；DINOv3-L 骨干。',mcpdepth:'待核实；应按所选版本检查官方依赖。',pager:'官方测试 Linux、Python 3.10、PyTorch≥2.0、CUDA≥12.1。',reper360:'官方环境为 Python 3.9 与 requirements.txt。',unidac:'官方 Python 3.10.18、torch 2.7.0、torchvision 0.22.0、cu118；DINOv3 ViT-L16。',vggt_omega:'官方 PyTorch 仓库；尚未完整审计精确版本要求。',dac:'官方 conda：Python 3.9、torch 1.13.1+cu116；需自定义 CUDA 算子，另有 Docker。',depth_anything_3:'官方 PyTorch 仓库；尚未完整审计精确版本要求。',da360:'官方 PyTorch 仓库；尚未完整审计精确版本要求。',depth_pro:'官方 PyTorch 仓库；尚未完整审计精确版本要求。',dreamcube:'官方环境采用 Python 3.11 与 requirements.txt。',panda:'官方 Python 3.10、torch 2.0.0、CUDA 11.7、cuDNN 8.5。',rpg360:'待核实；应按所选版本检查官方依赖。',st2_360d:'待核实；官方实现及运行环境尚未确认。',unidepth_v2:'官方 Linux、Python≥3.10、CUDA≥11.8。',unik3d:'官方 Linux、Python≥3.10、CUDA≥11.8；安装示例采用 cu121。',vggt:'官方 PyTorch 仓库；尚未完整审计精确版本要求。',video_depth_anything:'官方 PyTorch 仓库；尚未完整审计精确版本要求。',depth_anything_v2:'官方 PyTorch 仓库；尚未完整审计精确版本要求。',depth_anywhere:'官方精简环境为 Python 3.8 与 requirements.txt；教师、学生依赖不同。',elite360d:'官方 Python 3.10、PyTorch≥1.12.0、CUDA≥11.3。',metric3d_v2:'官方 PyTorch 仓库；尚未完整审计精确版本要求。',bifuse_pp:'官方 PyTorch 仓库；尚未完整审计精确版本要求。',hrdfuse:'待核实；应按所选版本检查官方依赖。','360monodepth':'官方 Python≥3.8，加 C++ Ceres、Eigen、OpenCV、pybind11；推荐 Docker。',mode:'官方 PyTorch≥1.5.0；球面卷积编译要求 gcc/g++≤7.5.0。',omnifusion:'官方测试 Python 3.7.4、PyTorch 1.9.0、CUDA 11.6。',panoformer:'官方 PyTorch 1.7.1、Python 3.8、CUDA 10.1、RTX 3090。',unifuse:'官方旧环境 Python 3.6、torch≥1.0、CUDA≥9；未测试现代版本兼容性。',odgsslam2026:'CUDA 全向光栅化；基于图的关键帧移除减少显存，未进行本地基准。',p2uslam2026:'CPU 特征法架构；完整源码不可用，无法做性能分析。',panoair2026:'论文：C++/ONNX；Jetson Orin NX 的 TensorRT 配置为步长 3、10 Hz，非本地结果。',panogsslam2026:'论文采用 RTX 4090；未在本机复现运行效率。',mast3rslam2025:'CUDA；论文 RTX 4090 结果不是本地测量。',okvis2x2025:'Ubuntu C++/CMake；神经立体、MVS 与稠密建图增加计算量。',panoslam2025:'高斯优化与全景分割视觉模型；运行效率待核实。','360orbslam2024':'ORB-SLAM2 式多线程加深度网络；采用 CARLA 评测。',dbafusion2024:'CUDA/PyTorch 与优化后端。',dpvslam2024:'单张 CUDA GPU；论文报告的配置需 5–7 GB 显存，不是本机测量。',monogs2024:'作者采用 RTX 4090；另有加速分支与 CUDA 光栅化器。',splatam2024:'PyTorch/CUDA 高斯光栅化；优化量依场景而定。',dpvo2023:'CUDA/PyTorch；官方支持 Ubuntu 20/22 与 CUDA 11/12 环境。',goslam2023:'CUDA/PyTorch、tiny-cuda-nn；跟踪、后端与建图并行。',lfvislam2023:'基于 VINS 的 ROS1/C++ 系统，采用 PAL 标定。',okvis2_2022:'C++/CMake；可选 LibTorch 分割与 ROS2。',codevio2021:'学习深度解码器与 VIO；完整官方发布尚未确认。',droidslam2021:'CUDA；官方 README 提醒 GPU 显存需求较高。',orbslam3_2021:'CPU C++；是否使用 IMU 由传感器模式决定。',basalt2020:'CPU C++；官方安装有 CMake 与二进制路径。',d3vo2020:'学习推理与直接法优化器；无本地运行效率测试。',omnislam2020:'多台同步相机与学习全向立体；未在本地测试。',openvins2020:'CPU；需要相机与 IMU 同步及标定。',stella_vslam:'CPU C++；官方文档介绍 Docker 与 ROS 包装。',vinsfusion2019:'官方 ROS1/Ceres 实现；作者建议硬件同步与全局快门。',svo_pro:'C++ ROS1；依赖滑窗后端、iSAM2 和 DBoW2。'
  };
  const specifications = {
    da2_panorama:{input:{projection:'完整球面 ERP；原始鱼眼需经过标定后映射。',intrinsics:'标准完整 2:1 ERP 不使用针孔 K，但方位与角度定义必须一致。',resolution:'训练 512×1024，推理尺寸按配置。',gravity:'公开接口无需重力测量；训练方位先验仍可能存在。',synchronization:'单帧无需外部传感器同步；接入 VIO 时需时间戳和外参。'},output:{point_map:'distance2pointcloud 导出 PLY。',normal:'由预测距离计算，不代表独立法线预测头。',confidence:'仅可选输入掩码，未核实不确定性预测头。',depth_convention:'欧氏径向距离，明确为尺度不变；不是仿射逆深度。',pose_output:'未确认深度推理接口提供相机位姿；深度图本身不是轨迹。',runtime:'未核实可公平比较的时间、精度和峰值显存条件，未在本机测量。'}},
    dap:{input:{projection:'360°×180° ERP；原始鱼眼需外部转换。',intrinsics:'标准球面角度网格，不使用针孔 K。',resolution:'配置相关；应记录 YAML、骨干和实际填充或缩放后的 H、W。',gravity:'公开接口无需重力测量；训练方位先验仍可能存在。',synchronization:'单帧无需外部同步；接入 VIO 时需时间戳和外参。'},output:{point_map:'R_m 乘以单位 ERP 射线；可视化 PNG 不能直接作为公制深度。',normal:'存在几何监督或辅助工具，未核实独立推理法线输出。',confidence:'pred_mask 是距离有效掩码，不是标定不确定性；当前推理将无效像素设为 raw=1，即 100 米。',depth_convention:'欧氏径向距离；depth2point.py 的 z 轴为极轴向上，不同于 OpenCV 的 z 轴向前。',pose_output:'不提供已验证的连续相机轨迹。',runtime:'无本机时间或峰值显存测量。'}},
    mcpdepth:{input:{projection:'多柱面全景，并涉及球面和 ERP 转换。',intrinsics:'已知相机与投影映射。',extrinsics:'必须标定立体几何。',synchronization:'真实相机之间需要同步。'},output:{point_map:'由深度派生，未核实直接点图头。',depth_convention:'按标定多相机几何恢复；复用前应在 predict.py 核实导出数组的精确定义。',normal:'未核实直接法线头。',confidence:'待核实'}},
    pager:{input:{projection:'ERP 转为固定六面立方体。',intrinsics:'固定虚拟立方体标定；原始鱼眼需重投影。',resolution:'六面均为 504×504，与 ERP 输入分辨率无关。',extrinsics:'单张全景不需要外部外参。'},output:{depth_convention:'骨干头预测逐面平面 Z 的对数；最终 ERP 线性深度为欧氏距离，见附录 C。',normal:'支持表面法线，并单独发布法线权重。',confidence:'论文有数据噪声置信度头，但未证明具有物理标定意义。',point_map:'由深度派生，未核实直接点图头。'}},
    reper360:{input:{projection:'ERP 与同图立方体投影。',intrinsics:'标准 ERP 几何；原始鱼眼需标定和重投影。',resolution:'取决于权重和配置。'},output:{point_map:'run.py 仅在公制模式提供 PLY 导出。',depth_convention:'公制推理可导出 ERP 点云，但径向距离或 Z 的精确实现尚未完整审计；SSI 不能解释为已标定距离。',normal:'未核实直接法线头。',confidence:'待核实'}},
    unidac:{input:{projection:'通过显式标定变换支持透视、OpenCV 鱼眼、MEI 与 ERP。',intrinsics:'非 ERP 需要几何参数；独立 AnyCalib 预测标定有误差，不是真值。',resolution:'官方演示：MP3D 512×1024；ScanNet++ 512×704；KITTI360 704×704。',gravity:'公开接口无需重力测量，训练方位先验仍可能存在。',synchronization:'单帧无需外部同步；接入 VIO 需时间戳和外参。'},output:{point_map:'径向距离 R 乘单位射线，可选逆映射回原相机。',normal:'未核实直接法线头。',confidence:'有效或注意力掩码不是已标定的深度不确定性。',camera_parameters:'本模型不直接学习相机参数；野外演示调用独立 AnyCalib。',depth_convention:'欧氏径向距离。演示将 ScanNet++ 的 Z-buffer 除以单位射线 z 后映射到 ERP。',pose_output:'未核实相机位姿输出；单帧深度不构成连续轨迹。',runtime:'无本机运行时间或峰值显存测量。'}},
    vggt_omega:{input:{projection:'公开相机解码采用针孔 K；原始鱼眼与 ERP 验证待核实。',intrinsics:'不要求输入内参，可预测相机。',resolution:'512 in-wild、416 reproduction、256 text-aligned 权重；平衡 512 配置常为 624×416。'},output:{point_map:'演示由深度反投影；不能假定旧 VGGT 的直接点图头仍存在。',confidence:'深度置信度的标定性质待核实。',camera_parameters:'相机内外参、相机与寄存器标记；可选文本对齐嵌入。',depth_convention:'供 K 反投影的相机深度；坐标轴和符号尚需审计几何工具。',pose_output:'相机估计已提供，但不是已验证的在线惯性轨迹。'}},
    dac:{input:{projection:'透视、OpenCV 鱼眼、MEI 与 ERP，统一转换至规范 ERP。',intrinsics:'非 ERP 需要几何参数；自标定由独立模型提供，有预测误差。',resolution:'ERP 演示 512×1024；鱼眼 ERP 裁剪尺寸按配置。'},output:{point_map:'径向距离乘以已标定的单位射线。',depth_convention:'明确为欧氏径向距离而非 Z-buffer；原始 Z 真值除以单位射线 z。',confidence:'注意力或有效掩码不是已标定深度不确定性。',camera_parameters:'DAC 本身不估计相机参数。'}},
    depth_anything_3:{input:{projection:'公开深度射线形式采用针孔模型；任意视图不等于任意投影。',intrinsics:'可选内参 K，N×3×3。',extrinsics:'可输入已知相机位姿，启用位姿条件模式。',resolution:'取决于 process_res、API 预处理与具体模型，精确上限待核实。'},output:{point_map:'由深度、K 与外参派生；可选世界坐标三维高斯导出。',camera_parameters:'内参 N×3×3，外参 N×4×4，天空 N×H×W，以及 is_metric、scale_factor。',confidence:'conf 为 N×H×W，其物理不确定性标定待核实。',depth_convention:'光轴 Z 深度；P=R(D K^-1 p)+t，射线方向刻意不归一化。原始射线隐变量 N×H×W×6 含原点和非单位方向。',pose_output:'Any-view 或 Nested 输出公共坐标系相对相机；不等于在线惯性轨迹或全局公制保证。'}},
    da360:{input:{projection:'完整 2:1 ERP，不使用针孔 K。',resolution:'权重自带尺寸；测试默认 518×1036。'},output:{point_map:'EXR 和 PLY 使用归一化径向深度，不代表米。',depth_convention:'带估计偏移的逆径向距离或视差；倒数仍只恢复到未知尺度。',confidence:'未核实置信度头。'}},
    depth_pro:{input:{projection:'针孔 RGB；未确认原生鱼眼或完整 ERP 支持。',intrinsics:'缺少焦距时可估计，已有标定时应使用实测焦距。',resolution:'内部多尺度 1536×1536 推理，输出恢复原始图像尺寸。'},output:{point_map:'通过 K 派生，需标定或假定主点。',camera_parameters:'估计焦距，不提供完整畸变标定或位姿。',depth_convention:'焦距校正后的针孔公制光轴 Z；部署前应与 depth_pro.py 核对适配器。',runtime:'论文称 GPU 上 225 万像素约 0.3 秒，但本次未核实具体 GPU 与精度条件，不能直接作为部署帧率。'}},
    dreamcube:{input:{projection:'同步立方体平面，可导出 ERP。',intrinsics:'虚拟立方体几何，生成和感知流程不同。',resolution:'随任务和流程变化。'},output:{point_map:'可导出生成网格或高斯场景，生成内容不是观测测量。',depth_convention:'项目查看器将全景深度标为欧氏距离；感知适配器可能继承基础模型的仿射歧义。',normal:'未核实直接法线头。',confidence:'待核实'}},
    panda:{input:{projection:'2:1 ERP，不需要 K。',resolution:'默认高 504、宽 1008，均按 14 的倍数处理。'},output:{point_map:'点云工具使用相对径向值，不构成公制重建。',depth_convention:'归一化相对深度，数据集与版本的具体表示需按官方代码核实。',normal:'未核实直接法线头。'}},
    rpg360:{input:{projection:'ERP 分解为透视立方体六面。',intrinsics:'使用虚拟透视几何；由同一相机中心生成。'},output:{depth_convention:'最终全景深度按径向几何融合；尺度与上游深度模型绑定。',point_map:'由融合距离派生三维几何。',normal:'上游透视法线经图优化与融合。'}},
    st2_360d:{input:{projection:'ERP 转为虚拟透视图像序列。',intrinsics:'标准 ERP 与虚拟透视几何。'},output:{depth_convention:'精确径向或 Z 导出定义待核实，尺度继承视频骨干。',pose_output:'未核实真实在线 SLAM 轨迹输出。'}},
    unidepth_v2:{input:{projection:'透视相机；未确认原生完整 ERP 支持。',intrinsics:'可预测相机表示，也可使用已知内参；详见所选接口。'},output:{point_map:'米制相机点图 B×3×H×W。',depth_convention:'depth 为相机光轴 Z；radius 为点范数，即径向距离。',camera_parameters:'预测透视相机表示。',confidence:'提供模型不确定性，物理标定性质需另测。'}},
    unik3d:{input:{projection:'通用中心相机射线与球面表示，支持跨投影实验。',intrinsics:'可选已知相机或射线；也可由模型预测相机表示。'},output:{point_map:'相机坐标米制点图 B×3×H×W。',depth_convention:'depth=points[:,-1:] 为有符号相机 Z；distance=norm(points) 为径向距离，ERP 与后半球应使用 distance。',camera_parameters:'预测潜在射线，不一定是参数化内参 K。',confidence:'具体置信度接口与标定性质需按版本核对。'}},
    vggt:{input:{projection:'公开相机头采用针孔模型；未确认 ERP 或鱼眼。',intrinsics:'不需要输入内参，可预测 K。',resolution:'预处理长边 518，按 14 的倍数调整，并统一张量形状。'},output:{point_map:'world_points 为 B×S×H×W×3，位于参考或首帧相机坐标系，并有点图置信度。',confidence:'逐像素学习置信度，不是已标定协方差。',camera_parameters:'pose_enc B×S×9 解码为 OpenCV 世界到相机外参 B×S×3×4 与 K；可选跟踪点及可见性。',depth_convention:'相机光轴 Z；直接世界点图为另一输出。OpenCV 坐标 x 向右、y 向下、z 向前。',pose_output:'首帧公共坐标系相对相机，需要关联与后端才能构成 SLAM。'}},
    video_depth_anything:{input:{projection:'透视图像，未确认原生 ERP 或鱼眼。',intrinsics:'默认推理接口不需要内参。',synchronization:'有序 RGB 帧与帧率，不需要外部 IMU 同步。',resolution:'默认 input_size=518、max_res=1280；速度配置为 1×32×518×518。'},output:{point_map:'无直接公共世界坐标点图。',depth_convention:'相对表示或公制透视深度依权重变化；精确 Z 或径向适配约定待核实。',confidence:'未核实已标定的不确定性头。',runtime:'官方 A100、1×32×518²：Small FP16 延时 7.5 ms、显存 6.8 GB；Large 为 14 ms、23.6 GB。逐帧或窗口延时解释需查实现；非本机结果。'}},
    depth_anything_v2:{input:{projection:'透视针孔；未建立原生鱼眼或 ERP 支持。',intrinsics:'相对深度推理不需要 K。',resolution:'infer_image 默认 input_size=518，保持长宽比并按 14 的倍数处理。'},output:{point_map:'无直接点图；未解决表示、尺度和偏移前不能解释为欧氏几何。',depth_convention:'相对模型按有仿射歧义的逆深度类预测处理，不能直接乘 K^-1。独立 metric_depth 分支有自己的公制训练域。',normal:'不提供法线。',confidence:'默认接口无公开置信度头。'}},
    depth_anywhere:{input:{projection:'全景学生与六面虚拟透视教师。',intrinsics:'标准 ERP；原始鱼眼需标定后重投影。',resolution:'随学生与配置变化。'},output:{depth_convention:'未从原始解码器或数据加载器核实径向距离与光轴 Z 的区别。',normal:'未核实直接法线头。',confidence:'待核实'}},
    elite360d:{input:{projection:'ERP 与二十面体投影 ICOSAP。',intrinsics:'标准 ERP；原始鱼眼需标定和重投影。',resolution:'待核实，随所选模型配置变化。'},output:{depth_convention:'径向距离与光轴 Z 的精确解码定义未核实。',normal:'未核实直接法线头。',confidence:'待核实'}},
    metric3d_v2:{input:{projection:'针孔规范相机；大量相机内参不等于原生鱼眼或 ERP。',intrinsics:'可靠的公制焦距校正需要标定。',resolution:'缩放或填充按模型处理；相机 K 必须同步更新。'},output:{point_map:'由深度与 K 派生。',normal:'联合深度法线模型提供法线。',confidence:'部分接口暴露法线置信度，深度不确定性待核实。',depth_convention:'恢复规范焦距后为针孔光轴 Z；径向距离=Z×norm(K^-1 p)。',pose_output:'不恢复相机位姿。'}},
    bifuse_pp:{input:{projection:'ERP 与同图虚拟立方体。',intrinsics:'隐式球面几何，标准 ERP 不使用针孔 K。',resolution:'权重和配置相关，待核实。'},output:{depth_convention:'尚未审计解码器与重投影中的径向距离或 Z 定义。',camera_parameters:'训练位姿网络不代表已发布连续位姿推理。',confidence:'待核实'}},
    hrdfuse:{input:{projection:'ERP 与切平面投影。',intrinsics:'标准 ERP；原始鱼眼需标定和重投影。',resolution:'论文评测切平面图块 128×128 和 256×256。'},output:{depth_convention:'未从解码器或数据加载器核实径向距离与光轴 Z。',normal:'未核实直接法线头。',confidence:'待核实'}},
    '360monodepth':{input:{projection:'ERP 转为重叠二十面体切平面透视图。',intrinsics:'标准 ERP；原始鱼眼需标定和重投影。',resolution:'论文评测 1024×2048 ERP，支持高分辨率分解。'},output:{depth_convention:'论文 3.2 节明确球面视差为欧氏径向距离的倒数；视差预测保留仿射歧义。',normal:'未核实直接法线头。',confidence:'待核实'}},
    mode:{input:{projection:'校正后的 Cassini 或球面全景用于立体匹配。',intrinsics:'已知全向投影与标定立体几何。',extrinsics:'必须已知相机基线与相对位姿。',synchronization:'动态场景中真实相机之间必须同步。'},output:{depth_convention:'论文 3.1 节的 ρ 为相机中心到点的欧氏径向距离，立体换算与基线 B 成比例。',confidence:'立体阶段提供置信度图，不是已标定物理不确定性。'}},
    omnifusion:{input:{projection:'ERP 转为多个透视切平面图块。',intrinsics:'标准 ERP；原始鱼眼需标定和重投影。',resolution:'论文 Matterport3D/Stanford2D3D 为 512×1024，360D 为 256×512。'},output:{depth_convention:'未从原始解码器或数据加载器核实径向距离与光轴 Z。',normal:'未核实直接法线头。',confidence:'待核实'}},
    panoformer:{input:{projection:'ERP 配合切平面图块采样。',intrinsics:'标准 ERP，不采用针孔 K。',resolution:'模型和数据集相关，通常 512×1024，精确推理配置待核实。'},output:{depth_convention:'本次未从来源核实径向距离与光轴 Z。',point_map:'未核实直接点图输出。',confidence:'待核实'}},
    unifuse:{input:{projection:'ERP 加六面虚拟立方体，非六台独立传感器。',intrinsics:'隐式立方体与 ERP 几何，无物理针孔 K。',resolution:'标准配置 512×1024。'},output:{depth_convention:'未从解码器或数据加载器核实径向距离与光轴 Z；比较几何前必须检查。',point_map:'未核实直接点图输出。',normal:'未核实法线头。',confidence:'未核实置信度头。'}}
  };
  const slamDepthConventions = {
    odgsslam2026:'ERP 射线深度或径向距离必须与光栅化器一致；数据集导出与尺度换算仍需检查实现。',
    p2uslam2026:'稀疏三维路标与单位方位射线，不是稠密深度预测器。',
    panoair2026:'球面稀疏路标，不提供稠密深度预测。',
    panogsslam2026:'采用球面或 ERP 几何；由于代码未发布，初始深度的导出与归一化约定尚未核实。',
    mast3rslam2025:'相机坐标三维点图，归一化点向量定义射线；不能只按光轴 Z 深度解释。',
    okvis2x2025:'要求公制深度，读取器显式处理深度尺度；神经立体和多视图立体深度是需配置的模块。',
    panoslam2025:'透视 RGB-D 的深度约定，并非原生 ERP 径向距离。',
    '360orbslam2024':'欧氏径向距离；论文公式 (3) 用距离 d 乘单位球面射线反投影。',
    dbafusion2024:'DROID 式针孔重投影中的稠密逆深度状态；不是任意预训练单帧深度先验。',
    dpvslam2024:'针孔图块逆深度，不是稠密单图深度。',
    monogs2024:'针孔高斯渲染器；RGB-D 模式使用输入传感器深度，单目模式优化几何。',
    splatam2024:'须使用相机对应的 RGB-D 深度定义、数据集尺度和内参；渲染器要求一致的相机几何。',
    dpvo2023:'被跟踪图块上的针孔逆深度。',
    goslam2023:'DROID 式针孔逆深度结合神经隐式表面；RGB-D 输入需要标定。',
    lfvislam2023:'单位方位射线允许 z<0；输出稀疏几何，不是稠密 ERP 深度。',
    okvis2_2022:'稀疏路标几何，不提供学习稠密深度。',
    codevio2021:'在已标定图像网格上解码稠密深度；精确导出约定仍需检查实现。',
    droidslam2021:'稠密 BA 中采用针孔逆深度；RGB-D 模式额外接入物理深度信息。',
    orbslam3_2021:'稀疏三角化几何；RGB-D 模式使用特定相机的深度定义和尺度，并非通用径向距离预测网络。',
    basalt2020:'已标定射线上的稀疏逆距离路标，不是稠密预测深度。',
    d3vo2020:'用于相机反投影和虚拟立体视差约束的针孔深度，不是全景欧氏径向距离。',
    omnislam2020:'刚架或相机射线上的全向立体深度；导出的径向距离约定仍需检查实现。',
    openvins2020:'稀疏路标或逆深度特征表示，不提供逐像素预测深度图。',
    stella_vslam:'稀疏三维点，不提供学习稠密深度。',
    vinsfusion2019:'稀疏几何，没有稠密深度预测器。',
    svo_pro:'已标定射线上的稀疏深度滤波路标。'
  };
  // Keep the remaining unique depth-record constraints visible in Chinese too.
  specifications.vggt_omega.output.runtime = '待核实；没有已核实且可公平比较的公开运行效率测量。';
  specifications.dac.output.normal = '直接法线预测头待核实。';
  specifications.depth_anything_3.output.normal = '默认法线输出待核实。';
  specifications.da360.input.intrinsics = '不使用针孔内参 K。';
  specifications.depth_pro.output.confidence = '未核实默认置信度预测头。';
  specifications.panda.input.intrinsics = '无需内参 K。';
  specifications.panda.output.confidence = '未核实公开置信度预测头。';
  specifications.panda.output.runtime = '官方提醒 1008×2016 推理显存超过 40 GB；默认 504×1008 的实际耗时与显存待核实。';
  specifications.rpg360.input.resolution = '论文评测 512×1024 和 1024×2048。';
  specifications.st2_360d.input.resolution = '作者项目声明最高支持 4K。';
  specifications.unidepth_v2.input.resolution = '采用自适应 resolution_level，并受宽高比约束。';
  specifications.unik3d.input.resolution = 'resolution_level 为 0–9，按宽高比与像素量自适应；内参和射线必须同步缩放。';
  specifications.unik3d.output.normal = '未核实法线输出预测头。';
  specifications.metric3d_v2.output.camera_parameters = '不恢复相机位姿。';
  specifications.bifuse_pp.output.point_map = '未核实直接点图输出。';
  const slamPoseOutputs = {
    mast3rslam2025:'是，由 SLAM 后端输出；原始点图自身不是轨迹。',
    dbafusion2024:'是。',splatam2024:'是。',codevio2021:'是。',droidslam2021:'是。',orbslam3_2021:'是。',
    d3vo2020:'是，由直接法视觉里程计与学习初始化、先验组合输出。',
    openvins2020:'是，输出连续视觉惯性状态；转换到机器人工具中心点需外参。核心不具备带全局回环的完整 SLAM。'
  };
  const slamImu = {odgsslam2026:false,p2uslam2026:false,panoair2026:true,panogsslam2026:false,mast3rslam2025:false,okvis2x2025:true,panoslam2025:false,'360orbslam2024':false,dbafusion2024:true,dpvslam2024:false,monogs2024:false,splatam2024:false,dpvo2023:false,goslam2023:false,lfvislam2023:true,okvis2_2022:true,codevio2021:true,droidslam2021:false,orbslam3_2021:false,basalt2020:true,d3vo2020:false,omnislam2020:false,openvins2020:true,stella_vslam:false,vinsfusion2019:'单目模式必须使用；双目模式可选。',svo_pro:'可选；视觉惯性模式必须使用。'};
  for (const [id, convention] of Object.entries(slamDepthConventions)) {
    const reviewed = zhRecords[id];
    specifications[id] = {
      input:{requirements:reviewed[0],imu:slamImu[id]},
      output:{primary:reviewed[1],depth_convention:convention,metric_status:reviewed[2],pose_output:slamPoseOutputs[id] || '是，输出估计的六自由度轨迹；转换到腕部或机器人工具中心点需额外外参。',runtime:'待核实；没有可公平比较的本机运行效率测量。'}
    };
  }
  Object.assign(ui.zh,{
    native:'完整全景输入支持',
    footnote:'封面选取原论文截图或作者官网的真实方法图，并注明来源；PDF 截图附页码和图号，作者网页图单独标明，点击可放大。收录表示研究相关性，性能、许可与复现条件以原文和官方仓库为准。BibTeX 为阅读清单草稿，投稿前请核对出版信息。',
    header:'机器人视觉方法与数据集',eyebrow:'开放的机器人空间视觉资料库',hero:'全景深度、定位与建图',
    subtitle:'汇集全景、鱼眼与广视场的研究方法和数据集。',description:'检索论文与基准，比较模型输入输出、数据真值和复现条件。',entries:'条目 · 附原始来源',
    datasets:'数据集',collectionDatasets:'深度估计与定位建图数据集',datasetRecord:'数据集',datasetUnit:'个数据集',datasetSearch:'搜索数据集',datasetPlaceholder:'搜索数据集、传感器、真值、关键词…',datasetYear:'年份（论文或发布）',resultTotal:n=>`集合共 ${n} 项`,
    task:'适用任务',taskDepth:'深度估计',taskSlam:'定位与建图',allTasks:'全部任务',environmentType:'采集环境',allEnvironments:'全部环境',indoor:'室内',outdoor:'室外',
    reality:'数据来源',allRealities:'全部来源',real:'真实采集',synthetic:'合成渲染',mixedReality:'真实与合成',
    access:'获取方式',allAccess:'全部获取方式',openAccess:'公开下载',registrationAccess:'需注册或同意条款',requestAccess:'需申请访问',restrictedAccess:'受限访问',unknownAccess:'获取状态待核实',
    sensors:'传感器与模态',groundTruth:'真值与标注',homepage:'官方主页',download:'获取数据',datasetDetails:'数据集详情',closeDataset:'关闭数据集详情',datasetSummary:'数据集摘要',datasetOverview:'数据概览',datasetSpecs:'几何、真值与评测协议',accessLicense:'获取方式与许可',
    recommended:'阅读优先：成熟基准',tier_established:'经典基准',tier_common:'常用资源',tier_specialized:'专项资源',tier_pending:'待发布或待核实',curationGuide:'排序与标注说明',curationTitle:'阅读优先级',curationScope:'适用范围',curationReason:'排序依据',curationReviewed:'标注核查日期',curationEvidence:'逐项排序依据 ↗',curationNote:'默认先展示在相应任务中协议较成熟、便于建立对照的基准，再列常用和专项资源；待发布或获取待核实的条目靠后。分级是按任务和版本作出的编辑判断，不是引用量、下载量或性能排名。可切换年份或名称排序。',
    datasetDescription:'按相机类型、任务、采集环境和获取方式检索，核查深度、位姿与地图真值的来源和定义。',
    datasetFootnote:'配图为官方数据示例或论文中的数据集图，点击查看大图与出处，并非本站复现结果。区分原生采集、渲染深度和估计轨迹；相关派生集可能复用相同场景。标定、有效掩码、数据划分和访问条款以对应版本的官方说明为准。',
    datasetCompareHint:'勾选数据集，比较传感器、真值与评测协议',datasetCompareTitle:'数据集对比',datasetCompareIntro:'比较同一口径的数据来源与真值，核查任务适用性和访问条件。',exportDatasets:'导出数据集'
  });
  Object.assign(ui.en,{
    native:'Full-panorama input support',
    footnote:'Covers show paper excerpts or real figures from author project pages, with attribution. PDF excerpts include page and figure numbers; author webpage images are labeled separately. Click to enlarge. Check primary sources for performance, licensing and reproduction requirements. Verify BibTeX metadata before citing.',
    header:'Robotics methods & datasets',eyebrow:'AN OPEN SPATIAL VISION COLLECTION',hero:'Panoramic Depth & SLAM',
    subtitle:'Methods and datasets for panoramic, fisheye and wide-field perception.',description:'Explore papers and benchmarks. Compare model interfaces, ground-truth provenance and reproduction requirements.',entries:'entries · primary sources linked',
    datasets:'Datasets',collectionDatasets:'DEPTH & SLAM DATASETS',datasetRecord:'Dataset',datasetUnit:'datasets',datasetSearch:'Search datasets',datasetPlaceholder:'Search datasets, sensors, ground truth, keywords…',datasetYear:'Year (paper / release)',
    task:'Tasks',taskDepth:'Depth estimation',taskSlam:'SLAM / localization',allTasks:'All tasks',environmentType:'Environment',allEnvironments:'All environments',indoor:'Indoor',outdoor:'Outdoor',
    reality:'Data source',allRealities:'All sources',real:'Real captures',synthetic:'Synthetic renders',mixedReality:'Real & synthetic',
    access:'Access',allAccess:'All access types',openAccess:'Public download',registrationAccess:'Registration / terms',requestAccess:'Access request',restrictedAccess:'Restricted access',unknownAccess:'Access unverified',
    sensors:'Sensors & modalities',groundTruth:'Ground truth & labels',homepage:'Homepage',download:'Get data',datasetDetails:'Dataset details',closeDataset:'Close dataset details',datasetSummary:'Dataset summary',datasetOverview:'Dataset overview',datasetSpecs:'Geometry, ground truth & evaluation',accessLicense:'Access & licensing',
    recommended:'Reading priority: established first',tier_established:'Established benchmark',tier_common:'Widely used resource',tier_specialized:'Specialized resource',tier_pending:'Awaiting release / verification',curationGuide:'Ordering & labels',curationTitle:'Reading priority',curationScope:'Scope',curationReason:'Why this order',curationReviewed:'Labels reviewed',curationEvidence:'Itemized ordering evidence ↗',curationNote:'Default order starts with established protocols and useful controls in each stated task, followed by other common and specialized resources. Awaiting-release or unverified-access items follow. Tiers are editorial, scoped to tasks and versions; they are not measured citation, download or performance rankings. Year and name sorting remain available.',
    datasetDescription:'Filter camera geometry, tasks, environment and access. Check how depth, poses and maps were measured or derived.',
    datasetFootnote:'Images are official dataset examples or paper excerpts; click for sources. They are not results reproduced by this website. Distinguish native captures, rendered depth and estimated trajectories. Derivative datasets may share scenes. Check the cited version for calibration, valid masks, splits and access terms.',
    datasetCompareHint:'Select datasets to compare sensors, ground truth & evaluation',datasetCompareTitle:'Dataset comparison',datasetCompareIntro:'Compare data provenance, ground truth, task suitability and access using consistent definitions.',exportDatasets:'Export datasets'
  });
  // Reviewed panoramic VO, mapping and loop-closure additions (2026-10-17).
  Object.assign(summaries, {
  "vo360_2022": "Direct ERP visual odometry with spherical epipolar search and local photometric bundle adjustment. It jointly estimates poses, inverse radial distances, intrinsics and brightness, with monocular scale ambiguity and no global loop closure.",
  "vio360_2024": "An ERP-and-IMU EKF built on HybVIO, with spherical tangent-plane residuals and feature uncertainty. A useful panoramic VIO baseline; the promised implementation is not a verified runnable release.",
  "patchmatch_panorama2022": "Adds native ERP PatchMatch densification to OpenVSLAM, fusing neighboring keyframes into dense point clouds. A geometric mapping reference with monocular scale ambiguity; the original official repository is archived.",
  "dvo360_2026": "Learns distortion-aware spherical features and jointly optimizes ERP poses with sparse patch inverse ranges. This is monocular VO with Sim(3)-aligned evaluation, not loop-corrected metric SLAM.",
  "cubesplat2026": "Factorizes ERP/PAL frames into four co-centered virtual views and optimizes one shared pose with adjoint-consistent gradients and a Gaussian map. Learned depth initializes mapping; absolute scale and global loop closure remain unverified.",
  "panoloop2026": "Adds yaw-invariant retrieval, candidate suppression and geometric verification to feed-forward panoramic reconstruction. It uses Sim(3) and offline whole-sequence loop retrieval; the paper reports a median 0.60 FPS on an RTX 4090."
});
  Object.assign(zhRecords, {
  "vo360_2022": [
    "单台 360° 相机产生的单目 ERP 视频，直接使用光度观测；无需 IMU。",
    "六自由度相机轨迹、局部半稠密点几何，并联合优化球面内参、逆径向距离及仿射亮度。",
    "纯单目视觉存在任意全局尺度；需要外部公制参照才能解释为米。",
    [
      "以球面极线曲线替代针孔直线搜索，直接在 ERP 上优化。",
      "局部滑窗 VO 没有论文明确描述的全局回环模块。",
      "作者项目提供论文、补充材料与数据集入口；未核实完整官方代码或许可。",
      "论文结果不能直接解释为腕部或机器人工具中心点定位精度。"
    ]
  ],
  "vio360_2024": [
    "ERP 全景图像序列与同步 IMU；需要相机和 IMU 的外参、时间及传感器标定。",
    "视觉惯性机体位姿、速度、IMU 偏置及协方差；通过稀疏三角化特征构造滤波约束。",
    "经过标定且运动充分可观测时，IMU 融合提供公制尺度；拼接式 360° 相机本身不提供可用的立体尺度。",
    [
      "基于 HybVIO 的 EKF；残差定义在球面切平面，并考虑 ERP 特征不确定性。",
      "论文扩展 Kalibr 来标定全景等效光心与 IMU；直接采用前侧鱼眼光心外参可能错误。",
      "属 VIO，未描述全局回环校正地图。",
      "按正式卷期记为 TIE 2024；在线日期为 2023 年 12 月 25 日。",
      "论文承诺的 Gatsby23/360-VIO 仓库当前未能访问，不能据此标为源码已发布。"
    ]
  ],
  "patchmatch_panorama2022": [
    "单目 ERP 视频、相机配置与可选掩码；稠密化线程读取 OpenVSLAM 关键帧、位姿及相邻帧。",
    "底层系统给出轨迹；新增线程计算关键帧稠密深度，经一致性过滤融合为稠密点云，可导出地图与 PLY。",
    "尺度继承单目 OpenVSLAM，仍存在任意全局尺度；稠密化不增加公制基线。",
    [
      "是已有 SLAM 的几何稠密建图扩展，不是独立新 VO 前端，也不是单张图像深度预测网络。",
      "直接处理 ERP，避免把立方体各面作为独立照片造成传播中断。",
      "回环来自底层 OpenVSLAM；回环之后稠密点的全局一致性维护尚未单独审计。",
      "原官方仓库已于 2024 年 3 月归档，并指向 stella_vslam_dense 后继实现。",
      "论文正式作者为 Surmann、Thurow、Slomma 三人；不以仓库 README 的贡献者列表替代论文作者。"
    ]
  ],
  "dvo360_2026": [
    "单目完整 ERP RGB 视频或图像序列；球面内参由 H、W 计算；无需 IMU 或真实立体基线。",
    "六自由度 VO 轨迹、联合优化的稀疏图块逆距离和三维点；官方 demo 可保存 TUM 轨迹与 PLY 点云。",
    "单目视觉仅确定到未知尺度；论文轨迹经过 Sim(3)-Umeyama 对齐，训练监督不保证实际部署的绝对尺度。",
    [
      "属于视觉里程计，未包含明确的全局回环后端。",
      "官方推理代码与权重入口可用，训练流程尚未提供；代码 MIT，独立权重许可待核实。",
      "真实视频基准使用 SfM 估计的伪真值，不是动捕真值；论文尺度对齐误差不能视为腕部精度保证。",
      "论文 Jetson Orin 默认约 2 FPS、快速配置约 5 FPS，均非本机测量。"
    ]
  ],
  "cubesplat2026": [
    "单目 ERP 或已标定 PAL 序列；每帧转为四个固定朝向的共心虚拟针孔视图，统一优化一个主相机位姿；Depth Anywhere/UniFuse 为高斯初始化提供深度。",
    "全景相机轨迹、稠密各向异性三维高斯地图、渲染视图和 PLY；通过伴随映射汇总多个虚拟面的位姿梯度。",
    "四个虚拟面没有物理基线。论文称初始化深度为公制，但未核实跨域绝对尺度、轨迹对齐及深度归一化细节，不能据此认定公制定位。",
    [
      "接口明确接受完整 ERP；内部使用四个虚拟透视面，而非直接 ERP 高斯光栅化；不属于真实多相机系统。",
      "学习深度用于地图初始化和插点，不是持续的位姿跟踪深度约束；没有 IMU 或深度传感器融合。",
      "未确认明确的全局回环模块；拼接和标定误差、弱纹理及动态场景会影响稳定性。",
      "源码与 ERP/PAL 配置已提供；完整许可及尺度转换实现仍待审计。论文 RTX 4070 Ti SUPER 约 1.53 FPS，非本机测量。"
    ]
  ],
  "panoloop2026": [
    "单目完整 ERP 视频；冻结 PanoVGGT 在 518×1036 分辨率下按 60 帧分块、相邻重叠 30 帧；回环检索使用完整序列，无需 IMU。",
    "经过全局回环修正的相机轨迹和稠密点云；内部包含分块点图、置信度代理、YIP 检索、SCS 候选抑制、MSV 验证和 Sim(3) 位姿图。",
    "前馈几何不是公制；分块和位姿图采用 Sim(3)。论文轨迹经过 Sim(3)-Umeyama 对齐，稠密重建采用 Sim(3)+ICP，不能将报告的米制误差视为直接公制输出。",
    [
      "完整序列离线回环，不是在线流式系统；论文 RTX 4090 中位数仅 0.60 FPS，前馈不等于实时。",
      "YIP 对整数 token 列循环位移严格不变，对真实偏航仅近似不变；没有俯仰或横滚不变性保证。",
      "仅在 360Loc 评估，跨数据集、多会话、大范围户外及高度动态场景尚未验证。",
      "已核对正式论文和补充材料；未确认官方完整代码、专用权重或实现许可，不能标为源码已发布。"
    ]
  ]
});
  Object.assign(specifications, {
  "vo360_2022": {
    "input": {
      "requirements": "单目 ERP 视频及光度观测，无需 IMU。",
      "projection": "原生完整全景 ERP 与球面中心投影。",
      "intrinsics": "由 ERP 尺寸给出初值，并在线优化球面内参。",
      "imu": false
    },
    "output": {
      "primary": "局部滑窗相机轨迹与半稠密点几何。",
      "depth_convention": "逆欧氏径向距离，不是相机 Z。",
      "metric_status": "纯单目任意尺度。",
      "pose_output": "是，局部 VO；转换到腕部或 TCP 需外参。",
      "runtime": "无本机运行效率测试；完整官方实现待核实。"
    }
  },
  "vio360_2024": {
    "input": {
      "requirements": "ERP 序列、同步 IMU 和传感器标定。",
      "projection": "ERP 特征映射至球面单位方位射线。",
      "extrinsics": "全景等效光心与 IMU 的外参，不应直接替换为某侧鱼眼外参。",
      "imu": true
    },
    "output": {
      "primary": "视觉惯性位姿、速度、偏置和协方差。",
      "depth_convention": "稀疏三角化球面路标，没有逐像素稠密深度预测。",
      "metric_status": "在标定、同步及运动可观测条件下由 IMU 提供公制尺度。",
      "pose_output": "是，EKF 视觉惯性状态；没有已核实的全局回环地图。",
      "runtime": "未在本机复现；完整官方源码和环境尚未核实。"
    }
  },
  "patchmatch_panorama2022": {
    "input": {
      "requirements": "单目 ERP 视频、相机配置和可选掩码。",
      "projection": "原生 ERP 跟踪及全景 PatchMatch。",
      "imu": false
    },
    "output": {
      "primary": "轨迹、关键帧稠密深度、一致性过滤后的融合点云与 PLY。",
      "depth_convention": "全景多视立体几何；导出深度标量的精确径向约定尚未独立审计。",
      "metric_status": "继承单目视觉的任意尺度。",
      "pose_output": "是，由底层 OpenVSLAM 提供；回环也继承自该系统。",
      "runtime": "官方 C++/CUDA，提供 NVIDIA Container Toolkit / Docker 示例；没有本机运行效率测量。"
    }
  },
  "dvo360_2026": {
    "input": {
      "requirements": "连续单目完整 ERP RGB；球面内参仅依赖分辨率，仍需正确拼接和角度定义。",
      "projection": "完整 ERP，经球面特征提取与球面重投影；不需要先拆 cubemap。",
      "imu": false
    },
    "output": {
      "primary": "六自由度轨迹、稀疏图块几何和点云。",
      "depth_convention": "公式 (2)：d=1/√(x²+y²+z²)，是单位球面射线上的逆径向距离，不是光轴 Z；不输出完整稠密单图深度。",
      "metric_status": "单目尺度存在歧义；论文使用 Sim(3)-Umeyama 对齐。",
      "pose_output": "是，输出 VO 轨迹；无明确全局回环；腕部或工具中心点需要额外外参。",
      "runtime": "论文 Jetson Orin 默认 2 FPS、快速配置 5 FPS；与硬件、分辨率和图块数绑定，非本机结果。"
    }
  },
  "cubesplat2026": {
    "input": {
      "requirements": "单目 ERP/PAL 序列、相机几何与固定虚拟面旋转；学习全景深度提供高斯初始化。",
      "projection": "完整 ERP 接口，内部四个固定朝向的共心虚拟针孔面；不是四台物理相机。",
      "imu": false
    },
    "output": {
      "primary": "统一相机轨迹、稠密高斯地图与可渲染视图。",
      "depth_convention": "ERP 学习深度与虚拟针孔面的 Z 深度必须转换一致；径向距离、归一化和导出单位尚未逐行核实。",
      "metric_status": "学习深度初始化不能保证跨域公制尺度；共心虚拟面不提供立体基线；评测对齐细节待核实。",
      "pose_output": "是；未核实明确的全局回环模块。",
      "runtime": "论文 RTX 4070 Ti SUPER 约 1.53 FPS；README 的环境测试使用 RTX 3090，二者不能混作同一测速配置。"
    }
  },
  "panoloop2026": {
    "input": {
      "requirements": "完整 ERP RGB 序列；冻结 PanoVGGT；回环检索必须看到完整序列。",
      "projection": "完整 ERP；论文 518×1036、60 帧分块、重叠 30 帧。",
      "imu": false
    },
    "output": {
      "primary": "离线回环校正轨迹和稠密点云，包含 YIP→SCS→MSV 与全局 Sim(3) 优化。",
      "depth_convention": "骨干对每个像素预测分块坐标下的两个三维点，分歧用作置信度代理；不是独立公制深度预测器。",
      "metric_status": "非公制前馈几何；轨迹评测采用 Sim(3)-Umeyama，点云采用 Sim(3)+ICP。",
      "pose_output": "是，离线全局校正轨迹；不支持已验证的在线流式部署。",
      "runtime": "论文单张 RTX 4090 中位数 0.60 FPS，明确不是实时；没有本机效率测量。"
    }
  }
});
  Object.assign(licenses, {
  "vo360_2022": "待核实：未核实完整官方实现及其许可。",
  "vio360_2024": "待核实：未核实完整官方实现及其许可。",
  "patchmatch_panorama2022": "仓库顶层为 BSD-2-Clause；捆绑依赖遵循各自许可。",
  "dvo360_2026": "主推理代码为 MIT；独立分发的权重条款待核实。",
  "cubesplat2026": "README 明示第三方研究与非商业限制；独立顶层源码许可和完整依赖条款尚未确认。",
  "panoloop2026": "实现与权重许可待核实；论文版权声明不等于开源软件许可。"
});
  Object.assign(environments, {
  "vo360_2022": "光度滑窗优化；未确认可安装的完整官方源码环境，未在本机测试。",
  "vio360_2024": "HybVIO 式 EKF 与全景 Kalibr 扩展；官方源码环境和运行效率未核实。",
  "patchmatch_panorama2022": "C++/CUDA；官方提供 NVIDIA Container Toolkit 与 Docker 构建及视频示例。",
  "dvo360_2026": "官方 environment.yml：Python 3.12、PyTorch 2.3.1、CUDA 12.2；需 Eigen 和自定义 CUDA 组件。",
  "cubesplat2026": "README 测试 Ubuntu 22.04、Python 3.9、PyTorch 2.0.1、CUDA 11.8、RTX 3090；有自定义高斯光栅化扩展。论文测速硬件另为 RTX 4070 Ti SUPER。",
  "panoloop2026": "论文使用冻结 PanoVGGT、单张 RTX 4090；完整序列离线检索与 Sim(3) 位姿图，尚未确认可运行的官方环境发布。"
});
  Object.assign(families, {
  "direct panoramic VO": "直接法全景视觉里程计",
  "filter panoramic VIO": "滤波式全景视觉惯性里程计",
  "panoramic SLAM / geometric dense mapping": "全景 SLAM／几何稠密建图",
  "learned panoramic sparse-patch VO": "学习式全景稀疏图块视觉里程计",
  "cubemap panoramic Gaussian SLAM": "立方体投影全景高斯定位建图",
  "offline feed-forward panoramic loop-closure SLAM": "离线前馈全景回环定位建图"
});
  // Reviewed weekly additions, 2026-10-19.
  Object.assign(summaries, {
  "geopano2026": "Reconstructs a single ERP panorama through 10 co-centered virtual views, overlap-masked Pano-Attention and point-map fusion. Its losses align scale to ground truth; metric output and public implementation are unverified.",
  "aprilvins2026": "Combines fisheye VIO with sequence-local AprilTag geometry and separate prior-admission/output gates for close-range UMI teaching. Estimator code and MILD data remain promised after acceptance."
});
  Object.assign(zhRecords, {
  "geopano2026": [
    "单张完整 ERP RGB 全景；内部生成 8 个水平、1 个向上和 1 个向下的共心虚拟透视视图；无需 IMU。",
    "直接预测各虚拟视图的局部三维点图，重投影并融合为全景点云；可再重投影为 ERP 深度。",
    "局部与全景点云损失均先求预测到真值的最佳标量对齐；输出保留未知全局尺度，不能据此宣称米制深度或米制定位。",
    [
      "2026 年 10 月 15 日提交的新预印本；正式发表出处尚未核实。",
      "10 个视图来自同一张全景的同一投影中心，不是物理多相机或有基线的立体系统。",
      "属于单图三维重建；没有已核实的真实运动轨迹、VO、SLAM 或回环输出。",
      "截至 2026 年 10 月 19 日，未在作者原始来源中核实公开实现和权重；这不等于证明代码不存在。",
      "训练采用已有 Holo360D；本论文未提出独立命名的新数据集。"
    ]
  ],
  "aprilvins2026": [
    "经过标定的鱼眼图像与同步 IMU、已知 AprilTag 编号和物理尺寸，以及相机—机体—TCP 外参；无需预先测量全部标签位姿。",
    "视觉惯性机体位姿、速度与 IMU 偏置；经过导出门控及外参转换的 TCP 轨迹，以及序列局部标签几何。",
    "标定 IMU 与已知标签尺寸提供公制约束；依赖同步、标定和有效观测。论文使用 SE(3) 对齐，不拟合尺度。",
    [
      "球面切平面标签残差接入 VINS-Fisheye 固定滞后滑窗；先验接纳与联合状态导出分别门控。",
      "没有已核实的完整 ERP 输入、稠密深度预测或全局回环模块。",
      "参考轨迹来自机器人运动学与编码器；毫米级对齐误差只对应论文 AprilTag4 及逐序列配置，不是独立绝对精度保证。",
      "算法、MILD 数据和评测清单待论文录用后发布；公开项目网页与受限离线上传服务不等于开源实现。"
    ]
  ]
});
  Object.assign(specifications, {
  "geopano2026": {
    "input": {
      "frames": "单张完整 ERP RGB 全景。",
      "projection": "完整 ERP 接口，内部拆为 10 个重叠共心虚拟针孔视图：8 个水平、1 个向上、1 个向下。",
      "intrinsics": "采用标准 ERP 球面几何和固定虚拟视图射线；未核实任意原始鱼眼图像接口。",
      "resolution": "Holo360D 训练源为 2880×1440；网络实际缩放与已发布推理配置待核实。",
      "extrinsics": "不需要实测多相机外参；所有虚拟视图具有同一投影中心。",
      "imu": "无需。",
      "gravity": "未描述实测重力输入；方向鲁棒性尚未独立核实。",
      "synchronization": "单张全景；实际相机采集和拼接同步仍属于外部系统条件。"
    },
    "output": {
      "primary": "局部三维点图、融合后的全景点云及重投影 ERP 深度。",
      "point_map": "直接局部点图预测头；之后进行球面重投影和融合。",
      "normal": "未核实独立法线预测头。",
      "confidence": "未核实标定过的置信度输出。",
      "camera_parameters": "没有已核实的部署相机参数输出；虚拟视图朝向来自单张全景。",
      "depth_convention": "原文预测三维点图并在球面坐标融合，再生成 ERP 深度；尚无经核实的导出实现，因此不臆断序列化标量的 range/Z-depth 约定。",
      "metric_status": "尺度不变；第 3.4 节公式 (3)、(4) 均显式进行最佳尺度对齐。",
      "pose_output": "没有已核实的真实运动轨迹或在线 SLAM 位姿输出。",
      "runtime": "论文评测使用单张 NVIDIA A800，训练使用四张 A800；没有本机运行效率或峰值显存测量。"
    }
  },
  "aprilvins2026": {
    "input": {
      "requirements": "经过标定的鱼眼序列、同步 IMU、已知标签编号和尺寸及 TCP 外参。",
      "projection": "直接鱼眼反投影到单位球面；未确认完整 ERP 输入。",
      "intrinsics": "需要鱼眼逆投影标定；标签角点残差定义在球面切平面。",
      "extrinsics": "相机到机体以及机体/相机到 TCP 的外参。",
      "imu": true
    },
    "output": {
      "primary": "经过导出门控的机体及 TCP 轨迹、速度与偏置。",
      "depth_convention": "稀疏特征和标签几何，不提供稠密径向距离或 Z 深度。",
      "metric_status": "标定 IMU 与已知标签尺寸提供有条件的公制约束；论文 SE(3) 对齐不拟合尺度。",
      "pose_output": "是；导出联合优化的已接纳状态，而非逐帧直接标签 PnP。",
      "runtime": "完整官方算法环境及可比运行效率待核实；未本机复现。"
    }
  }
});
  Object.assign(licenses, {
  "geopano2026": {
    "code": "待核实：尚未核实官方实现及其软件许可。",
    "weights": "待核实：尚未核实官方预训练权重及其许可。"
  },
  "aprilvins2026": "算法和数据许可待核实；论文与项目网页的公开访问不等于开源软件授权。"
});
  Object.assign(environments, {
  "geopano2026": "尚未核实可安装的官方推理环境；论文基于 DINOv2 与 π³ 初始化，评测使用单张 NVIDIA A800。",
  "aprilvins2026": "VINS-Fisheye 固定滞后滑窗与 AprilTag 前端；完整实现、依赖版本和本机效率尚未核实。"
});
  Object.assign(families, {
  "single-panorama feed-forward point-map reconstruction": "单张全景前馈点图重建",
  "fiducial-assisted fisheye VIO": "标记辅助鱼眼视觉惯性里程计"
});
  Object.assign(ui.zh, {
    geometry:'图像投影 / 输入表示',camera:'投影与配置',sidebarNote:'主分类按输入投影；广视场和真实多相机是辅助属性。支持可交叉，直接输入与转换流程分别标注。',
    taxonomyTitle:'相机分类与输入支持',taxonomyEvidence:'逐项分类依据 ↗',
    taxonomyGuide:'Pinhole 指针孔透视投影，Fisheye 指鱼眼成像，Panoramic 指完整球面 / ERP 表示。Wide-FOV 是视场属性，不是独立投影模型。类别可交叉，但须有输入证据；ERP 内部的 cubemap / 透视切片不会自动得到 Pinhole 标签，PAL / 环形图也不等于完整 ERP。直接输入表示不需外部跨投影转换，内部多视图计算仍会注明。',
    fovAttribute:'视场属性',rigAttribute:'相机配置',cameraSupport:'输入支持方式',allFov:'全部视场',wideFov:'广视场（有明确证据）',allRigs:'全部相机配置',multiRig:'真实多相机 / 立体',allSupport:'全部支持方式',directSupport:'直接输入',convertedSupport:'转换 / 派生流程',
    route_direct:'直接输入',route_reprojected:'重投影 / 切分',route_rendered:'渲染派生',route_stitched:'拼接派生',annular:'PAL / 环形像面',availability_documented:'已记录流程',availability_released:'已发布',availability_derivable:'需派生',availability_paper:'论文能力',availability_announced:'待发布',
    bothEnvironments:'室内与室外均包含',mixedReality:'真实与合成均包含',depthGT:'深度真值',trajectoryGT:'轨迹 / 位姿真值',allAnnotations:'全部标注状态',
    gt_yes:'已提供',gt_partial:'部分 / 有条件',gt_reference:'估计参考',gt_no:'未提供',gt_unknown:'待核实',annotationTitle:'真值覆盖与来源',
    annotationGuide:'“已提供”包括实测或合成渲染真值；“部分 / 有条件”表示仅部分序列、位姿或需投影处理；“估计参考”来自 SfM / SLAM 等估计，不等同独立真值。稀疏 LiDAR 与稠密深度、静态相机位姿与连续轨迹均在详情中区分。未知不表示没有。'
  });
  Object.assign(ui.en, {
    geometry:'Image projection / representation',camera:'Projection & rig',sidebarNote:'Main categories describe input projections. Wide FoV and physical camera rigs are separate attributes. Verified overlaps and conversion routes are labeled.',
    taxonomyTitle:'Camera categories & input support',taxonomyEvidence:'Per-record classification evidence ↗',
    taxonomyGuide:'Pinhole denotes perspective projection, Fisheye denotes lens imaging, and Panoramic denotes full spherical / ERP representation. Wide FoV is an angular attribute, not a separate projection. Categories may overlap with input evidence. Internal ERP cubemaps or perspective patches do not imply a standalone pinhole input; PAL / annular images are not full ERP. Direct input requires no external projection conversion; internal view processing is still documented.',
    fovAttribute:'Field of view',rigAttribute:'Camera configuration',cameraSupport:'Input support route',allFov:'All fields of view',wideFov:'Wide FoV (documented)',allRigs:'All camera configurations',multiRig:'Physical multi-camera / stereo',allSupport:'All support routes',directSupport:'Direct input',convertedSupport:'Converted / derived',
    route_direct:'Direct input',route_reprojected:'Reprojected / split',route_rendered:'Rendered derivative',route_stitched:'Stitched derivative',annular:'PAL / annular image',availability_documented:'Documented route',availability_released:'Released',availability_derivable:'Derivation required',availability_paper:'Paper capability',availability_announced:'Announced',
    bothEnvironments:'Both indoor & outdoor',mixedReality:'Both real & synthetic',depthGT:'Depth ground truth',trajectoryGT:'Trajectory / pose ground truth',allAnnotations:'All annotation statuses',
    gt_yes:'Provided',gt_partial:'Partial / conditional',gt_reference:'Estimated reference',gt_no:'Not provided',gt_unknown:'Unverified',annotationTitle:'Ground-truth coverage & provenance',
    annotationGuide:'Provided includes measured or synthetic rendered ground truth. Partial / conditional covers limited sequences or poses, or required projection. Estimated references from SfM / SLAM are separate from independent ground truth. Details distinguish sparse LiDAR from dense depth and static camera poses from continuous trajectories. Unknown does not mean absent.'
  });
  Object.assign(summaries, {
  "moge3": "Refines monocular point maps in a sparse 3D voxel shell to preserve thin structures. The released model predicts metric pinhole Z-depth and geometry; v3 full-panorama support is unverified.",
  "moge2": "Separates affine-invariant geometry from learned metric scale, refining real training labels with synthetic geometry. A pinhole metric point-map, Z-depth and optional-normal baseline.",
  "marigold": "Repurposes Stable Diffusion for synthetic-only affine-invariant monocular depth. Predictions retain scale and shift ambiguity, providing a diffusion-based pinhole depth reference."
});
  Object.assign(zhRecords, {
  "moge3": [
    "单张 RGB 张量，形状为 (3,H,W) 或 (B,3,H,W)，像素归一化到 [0,1]。",
    "公制 Z 深度、相机坐标点图、有效掩码及归一化内参；所选权重支持时输出法线。",
    "由学习得到的全局公制尺度因子恢复米制；不是外部测量尺度，也不保证特定场景精度。",
    [
      "官方项目标注 NeurIPS 2026 接收；仓库于 2026-08-18 宣布 MoGe-3 代码与权重发布。",
      "默认执行三次稀疏三维细化；可选导出各迭代结果。",
      "原始模型采用针孔投影。仓库的全景脚本当前导入 v1，不能作为 MoGe-3 支持完整 ERP 的证据。",
      "无效深度和点可能置为无穷大；使用前必须应用有效掩码。",
      "单图细节提升不等于时间一致性、VIO 精度或 SLAM 轨迹输出。"
    ]
  ],
  "moge2": [
    "单张 RGB 张量，形状为 (3,H,W) 或 (B,3,H,W)。",
    "公制 Z 深度、公制点图、有效掩码及归一化针孔内参；仅 -normal 权重输出法线。",
    "仿射不变相对几何与学习公制尺度分开预测；仍受场景域和焦距恢复误差影响。",
    [
      "作为 MoGe-3 之前的独立 NeurIPS 2025 基线，用于分析稀疏三维细化的增益。",
      "普通 moge-2-vitl 与 -normal 权重的法线能力不同。",
      "仓库全景脚本导入的是 v1；未核实 v2 原始鱼眼或完整 ERP 接口。",
      "单图公制点图不提供真实运动轨迹或时间一致性。"
    ]
  ],
  "marigold": [
    "单张 RGB 图像；无需输入相机内参。",
    "H×W 的 [0,1] 仿射不变深度；多次采样集成可产生未标定的不确定性。",
    "深度存在未知的正比例尺度和加性偏移；归一化值不是米，也不是逆深度。",
    [
      "本条以 CVPR 2024 原始深度论文为准；当前仓库还包含 2025 期刊扩展，v1-1 是同一系列的后续深度权重。",
      "去噪步数与集成次数影响速度和质量，集成偏差不能解释为公制误差界。",
      "原始深度模型不提供相机、轨迹或直接法线输出；后续法线权重属于独立任务。",
      "未核实原生鱼眼、完整 ERP 或时间一致性能力。"
    ]
  ]
});
  Object.assign(specifications, {
  "moge3": {
    "input": {
      "frames": "单张 RGB，(3,H,W) 或 (B,3,H,W)，数值为 [0,1]。",
      "projection": "针孔透视投影；以居中的主点及焦距/光轴偏移恢复相机几何。",
      "intrinsics": "可选水平视场角 fov_x（度）；缺省从点图恢复。输出 K 归一化，主点为 (0.5,0.5)。",
      "resolution": "resolution_level 或 num_tokens 控制编码计算量；输出分辨率与输入 H、W 相同。",
      "extrinsics": "无需。",
      "imu": "无需。",
      "gravity": "公开接口无需实测重力。",
      "synchronization": "单张图像；没有多帧或多传感器同步输入。"
    },
    "output": {
      "primary": "公制相机 Z 深度、相机坐标点图、有效掩码、归一化内参及可选法线。",
      "point_map": "预测仿射点图后恢复相机几何，并乘以学习公制尺度。稀疏三维细化默认迭代三次。",
      "normal": "所选权重支持时输出相机坐标法线；MoGe-2 的普通与 -normal 权重需区分。",
      "confidence": "有效像素掩码，不是已标定的深度不确定性。",
      "camera_parameters": "归一化针孔内参；不输出相机外参。",
      "depth_convention": "depth=points[...,2]，是相机 Z；径向距离需计算点范数。OpenCV 坐标为 x 右、y 下、z 前。force_projection 可用 Z 与 K 重新生成点图。",
      "metric_status": "学习得到的公制尺度先验；实际误差仍受场景域和标定恢复影响。",
      "pose_output": "不输出相机位姿或连续轨迹。",
      "runtime": "未在本机测量运行时间与峰值显存；不混用系列其他版本的效率。"
    }
  },
  "moge2": {
    "input": {
      "frames": "单张 RGB，(3,H,W) 或 (B,3,H,W)，数值为 [0,1]。",
      "projection": "针孔透视投影；以居中的主点及焦距/光轴偏移恢复相机几何。",
      "intrinsics": "可选水平视场角 fov_x（度）；缺省从点图恢复。输出 K 归一化，主点为 (0.5,0.5)。",
      "resolution": "resolution_level 或 num_tokens 控制编码计算量；输出分辨率与输入 H、W 相同。",
      "extrinsics": "无需。",
      "imu": "无需。",
      "gravity": "公开接口无需实测重力。",
      "synchronization": "单张图像；没有多帧或多传感器同步输入。"
    },
    "output": {
      "primary": "公制相机 Z 深度、相机坐标点图、有效掩码、归一化内参及可选法线。",
      "point_map": "预测仿射点图后恢复相机几何，并乘以学习公制尺度。",
      "normal": "所选权重支持时输出相机坐标法线；MoGe-2 的普通与 -normal 权重需区分。",
      "confidence": "有效像素掩码，不是已标定的深度不确定性。",
      "camera_parameters": "归一化针孔内参；不输出相机外参。",
      "depth_convention": "depth=points[...,2]，是相机 Z；径向距离需计算点范数。OpenCV 坐标为 x 右、y 下、z 前。force_projection 可用 Z 与 K 重新生成点图。",
      "metric_status": "学习得到的公制尺度先验；实际误差仍受场景域和标定恢复影响。",
      "pose_output": "不输出相机位姿或连续轨迹。",
      "runtime": "未在本机测量运行时间与峰值显存；不混用系列其他版本的效率。"
    }
  },
  "marigold": {
    "input": {
      "frames": "单张 RGB 图像，接口支持 PIL 或张量。",
      "projection": "针孔透视图像深度基线；未核实原生鱼眼或完整 ERP 接口。",
      "intrinsics": "相对深度推理无需内参；公制反投影仍需解决深度尺度/偏移并提供正确标定。",
      "resolution": "官方 v1-1 模型卡建议长边约 768 像素；也可处理其他尺寸。",
      "extrinsics": "无需。",
      "imu": "无需。",
      "gravity": "公开接口无需实测重力。",
      "synchronization": "单图推理，不维护时间状态。"
    },
    "output": {
      "primary": "[0,1] 仿射不变深度，不是公制米。",
      "point_map": "没有直接点图预测头；反投影需内参和已解决歧义的深度。",
      "normal": "原始深度权重不输出法线；系列后续法线模型是独立任务。",
      "confidence": "多次预测集成的未标定中位绝对偏差；单次预测时不存在。",
      "camera_parameters": "不预测相机内参或外参。",
      "depth_convention": "仿射不变深度而非逆深度，保留正比例尺度与加性偏移；未经对齐不能直接解释为物理 Z 或径向距离。",
      "metric_status": "尺度与偏移均有歧义，无单图米制尺度。",
      "pose_output": "不输出相机位姿或轨迹。",
      "runtime": "未在本机测量；去噪与集成次数会影响效率。"
    }
  }
});
  Object.assign(licenses, {
  "moge3": {
    "code": "MIT；内含 DINOv2 代码采用 Apache-2.0，依赖保留各自条款。",
    "weights": "官方 Ruicheng/moge-3-vitl 模型元数据标注 MIT，正文模型卡为空。"
  },
  "moge2": {
    "code": "MIT；内含 DINOv2 代码采用 Apache-2.0，依赖保留各自条款。",
    "weights": "官方 Ruicheng/moge-2-vitl-normal 模型元数据标注 MIT，正文模型卡为空。"
  },
  "marigold": {
    "code": "Apache-2.0",
    "weights": "CreativeML Open RAIL++-M；代码与权重许可不同。"
  }
});
  Object.assign(environments, {
  "moge3": "官方包要求 Python≥3.10 与 PyTorch；v3 稀疏细化依赖 FlexGEMM/Triton。官方不支持 macOS；未进行本机兼容性或推理测试。",
  "moge2": "官方共享包要求 Python≥3.10 与 PyTorch；应核对具体 v2 权重和当前依赖。未在本机复现。",
  "marigold": "官方 PyTorch/Diffusers 实现；DDIM/LCM 权重与调度器必须匹配，未完整审计精确版本或本机效率。"
});
  Object.assign(ui.zh, {
    multiRig:'多相机 / 基线立体（含仿真）',
    imageProvenance:'图像产品来源',directProduct:'直接相机观测',derivedProduct:'转换 / 渲染 / 拼接产品',
    route_direct_dataset:'相机观测',route_reprojected_dataset:'重投影产品',route_rendered_dataset:'渲染产品',route_stitched_dataset:'拼接产品',
    datasetCameraGuide:'数据集的支持路线按图像产品来源标注：渲染或拼接的 ERP 文件可能已经发布，不代表仍需用户转换。“已发布 / 需派生 / 待发布”另列；合成多相机可具有真实的虚拟基线，共心 cubemap 不属于该配置。'
  });
  Object.assign(ui.en, {
    multiRig:'Multi-camera / stereo (incl. simulation)',
    imageProvenance:'Image product provenance',directProduct:'Direct camera observations',derivedProduct:'Reprojected / rendered / stitched',
    route_direct_dataset:'Camera observations',route_reprojected_dataset:'Reprojected product',route_rendered_dataset:'Rendered product',route_stitched_dataset:'Stitched product',
    datasetCameraGuide:'Dataset routes describe image product provenance: rendered or stitched ERP files may already be released and need no user conversion. Released, derivable and announced availability is stated separately. Simulated stereo may have a virtual baseline; common-center cubemap faces do not form such a rig.'
  });
  Object.assign(summaries, {
  "pager": "Adapts DA3 to six cubemap faces for panoramic scale-invariant/metric depth, normals and sky. Separate indoor/outdoor scale heads and checkpoint variants require explicit evaluation settings."
});
  Object.assign(zhRecords, {
  "pager": [
    "单张 ERP RGB；论文同时训练透视图像。",
    "统一权重同时输出 ERP 尺度不变深度、公制深度、表面法线及天空掩码。",
    "统一权重采用尺度不变深度与学习公制尺度分支；仅公制权重采用直接公制预测头。自动室内外 CLIP 路由是投稿后的更新。",
    [
      "论文公制评测按数据集指定室内或室外尺度头，默认自动路由属于后续发布行为。",
      "输出高分辨率 ERP 不会增加固定六面网络输入的真实细节。",
      "官方代码与权重已提供。",
      "论文 v2 表 2（PDF 第 7 页）：PaGeR 在 9 个公制深度数据集/指标组合中有 8 项优于 DAP；唯一例外为 Matterport3D360 的 δ1，PaGeR 69.50%，DAP 80.19%。这是作者报告结果，未在本地复现。",
      "表 2 按 AbsRel（%）/RMSE（cm）/δ1（%）排列，PaGeR 对 DAP：Matterport3D360 为 21.83/123.48/69.50 对 30.16/168.88/80.19；Stanford2D3DS 为 10.94/45.43/90.94 对 10.97/53.39/90.64；ZüriPano 为 31.97/530.85/39.30 对 47.00/839.72/24.02。",
      "论文在 [0,75] 米范围直接评测公制预测，不做真值对齐。DAP 和 PaGeR 均有独立室内/室外预测头，论文按数据集指定域；不能把这些数值视为后加 CLIP 自动路由的实测结果，也不能跨评测协议推断全面领先。"
    ]
  ]
});
  Object.assign(summaries, {
  "depthmaster2026": "Unifies single-image metric geometry for pinhole and full ERP inputs. Panoramas use six overlapping perspective faces, virtual-camera conditioning and correspondence consistency; ERP depth is radial range.",
  "omnipoint2026": "A single-image metric point-map model for pinhole, raw fisheye and complete ERP inputs, with separated rays and radial distance. Optional intrinsics and sparse depth require distinct evaluation settings."
});
  Object.assign(zhRecords, {
  "depthmaster2026": [
    "单张针孔 RGB 或一张完整 ERP 全景图。",
    "针孔公制 Z 深度或全景径向距离、公制点图、法线及有效掩码。",
    "学习得到的公制尺度；尺度/仿射对齐评测额外使用真值，必须与原始米制结果区分。",
    [
      "本条为 2026 年 PolyU 统一透视/全景模型，与 2025 年同名扩散深度论文不同。",
      "官方仓库于 2026 年 9 月宣布 NeurIPS 2026 接收；本次未独立核实正式论文集条目。",
      "官方流程接收完整 ERP，内部生成六个 95° 重叠透视面；虚拟相机条件不是实测轨迹，也不构成真实多相机设备。",
      "原论文 PDF 第 7 页 Table 1 报告米制 AbsRel：Stanford2D3D 为 7.73 对 DAP 10.89，Matterport3D 为 9.49 对 17.78，PanoSUNCG 为 4.54 对 6.71，均值 7.25 对 11.79，数值沿用表内展示。限于作者报告的三个室内全景基准，未独立复现，也不代表所有场景均优于 DAP。",
      "复现米制评测需设置 evaluation.metric_depth_eval=true；默认全景配置仅评测尺度/仿射对齐。应沿 eval_panorama/eval.py 或 README 的 forward 后乘 metric_scale 路线；infer_panorama() 便利接口本身未应用此尺度。",
      "未核实原始鱼眼接口；不输出相机轨迹。单图几何精度不等于时间一致性或 SLAM 精度。"
    ]
  ],
  "omnipoint2026": [
    "单张 RGB；可选相机标定和／或与图像对齐的稀疏深度。",
    "相机中心坐标下的稠密公制点图、单位射线、径向距离、全局公制尺度与天空掩码。",
    "纯 RGB 的公制尺度来自学习先验；公制稀疏条件可通过后对齐提供外部尺度，两种评测必须区分。",
    [
      "官方项目与作者主页标注 ECCV 2026；尚未独立核实出版社章节 DOI。",
      "相机支持来自论文而非本地复现：截至 2026-10-20，已查官方页面有论文、海报和 BibTeX，未核实作者发布的公开推理代码或权重。",
      "Table 2 的全景比较对象是 DA²／Depth Anything in Any Direction，不是 DAP／Depth Any Panoramas；已查原论文及项目中未找到与 DAP 的直接比较。",
      "Table 2 在 Stanford2D3D-S 和 PanoSUNCG 上报告相对几何，不能据此声称全景公制深度超过 DAP。",
      "Table 3 在六个针孔数据集上分别报告纯图像、内参条件和稀疏深度条件的公制结果；不能把条件输入结果归给纯单图模型。",
      "法线一致性训练损失不代表有独立法线预测头；天空掩码不是已标定的深度置信度。",
      "单图点图不证明时间一致性、真实相机运动或 SLAM 精度。"
    ]
  ]
});
  Object.assign(specifications, {
  "depthmaster2026": {
    "input": {
      "frames": "单张针孔 RGB 或一张完整 ERP 全景图。",
      "projection": "针孔直接输入；ERP 经官方流程转换为六个 95° 重叠透视面。",
      "intrinsics": "针孔可选 fov_x，缺省恢复；ERP 使用投影生成的虚拟内参与旋转，不需要实测运动位姿。",
      "resolution": "论文全景评测为六个 518×518 面重投影为 512×1024 ERP；公开代码可处理其他目标尺寸。",
      "extrinsics": "不需要实测相机外参；ERP 的虚拟透视面共用相机中心。",
      "imu": "无需。",
      "gravity": "无需实测重力。",
      "synchronization": "单图推理；六个面来自同一 ERP，不是六帧时序。"
    },
    "output": {
      "primary": "针孔公制 Z 深度或全景径向距离、公制点图、法线及有效掩码。",
      "point_map": "预测点图乘以学习得到的 metric_scale；全景六面共享坐标与尺度。",
      "normal": "预测表面法线；全景先在 cubemap 面上表征几何，再进行 ERP 融合。",
      "confidence": "非天空/有效像素掩码；可选置信通道依权重配置而定，不是已标定误差。",
      "camera_parameters": "针孔归一化内参，主点居中；不估计真实相机外参。",
      "depth_convention": "针孔 infer 取点图 Z 分量并乘 metric_scale；ERP 官方评测先对点图应用尺度，再取范数形成 range，融合回全景。不可混用局部 Z 与全景径向距离。",
      "metric_status": "学习得到的公制尺度；尺度/仿射对齐评测额外使用真值，必须与原始米制结果区分。",
      "pose_output": "不输出估计相机位姿或轨迹；虚拟姿态是已知投影条件。",
      "runtime": "论文报告 A100 处理 1024×2048 ERP 为 531 ms，DAP 为 427 ms；未本机测量，不是 SLAM 全流程延迟。"
    }
  },
  "omnipoint2026": {
    "input": {
      "frames": "单张 RGB；可选相机标定和／或与图像对齐的稀疏深度。",
      "projection": "论文明确支持针孔透视、原始鱼眼、完整 ERP；不是仅将虚拟针孔切片作为推理输入。",
      "intrinsics": "可选标定转换为逐像素射线图；纯 RGB 推理可自行预测射线，无需实测内参。",
      "resolution": "尚未核实公开推理缩放、张量形状或预处理配置，因为未找到作者链接的实现。",
      "extrinsics": "纯图像模式无需外参；额外稀疏深度传感器必须在外部对齐到图像。",
      "imu": "未记录 IMU 输入。",
      "gravity": "未记录实测重力输入。",
      "synchronization": "单图预测；稀疏深度必须对应同一图像几何。多传感器标定与同步由集成系统负责。",
      "sparse_depth": "可选 LiDAR／SfM 稀疏条件先按有效值均值归一化，再经高斯平滑并附有效掩码；公制稀疏条件可对预测做后对齐。"
    },
    "output": {
      "primary": "相机中心坐标下的稠密公制点图、单位射线、径向距离、全局公制尺度与天空掩码。",
      "point_map": "P = s × d × r；r 为单位射线，d 为预测径向距离，s 为学习到的全局公制尺度。",
      "normal": "法线一致性属于训练损失；未记录独立法线输出头。",
      "confidence": "天空区域掩码，不是已标定的深度不确定性。",
      "camera_parameters": "逐像素射线场；可选已标定射线作为条件。未核实公开 K 恢复 API，也不输出外参或轨迹。",
      "depth_convention": "核心表示是单位射线上的欧氏径向距离，公制点为 s×d×r，公制 range 为点的范数 s×d。不能直接称为针孔 Z-depth；点图 Z 分量依赖坐标轴，在完整全景中不总为正。具体保存格式尚未由公开代码核实。",
      "metric_status": "纯 RGB 的公制尺度来自学习先验；公制稀疏条件可通过后对齐提供外部尺度，两种评测必须区分。",
      "pose_output": "未记录相机位姿、轨迹、VO／VIO 状态或回环输出。",
      "runtime": "未做本地推理计时或显存测量；论文中的 72 张 A100 是训练配置，不是推理硬件要求。"
    }
  }
});
  Object.assign(licenses, {
  "depthmaster2026": {
    "code": "MIT；第三方依赖保留各自条款。",
    "weights": "官方 Hugging Face 元数据标注 MIT；未下载权重。"
  },
  "omnipoint2026": {
    "code": "未知：尚未核实作者链接的公开推理代码。",
    "weights": "未知：尚未核实公开权重及其许可。"
  }
});
  Object.assign(environments, {
  "depthmaster2026": "官方 README 测试环境为 Linux、Python 3.10、PyTorch 2.4.0、CUDA 12.1；utils3d 固定为 3fab839f0be9931dac7c8488eb0e1600c236e183。未本机推理或兼容性测试。",
  "omnipoint2026": "论文采用 DINOv2 ViT-L 和 DPT 预测头；公开推理安装环境、硬件支持与精确版本要求尚未核实。"
});
  Object.assign(summaries, {
  "omniray2026": "A composite ray field combines a monotone radial base, spherical-harmonic and free-form residuals for pinhole, fisheye and full-ERP reconstruction. Geometry remains up to scale; official code/models are TBD.",
  "omnivloc2026": "Localizes ERP queries in a prebuilt metric pose-annotated map using retrieval, DAP depth, shared-scale graph optimization and spherical BA; full mode uses IMU/temporal priors."
});
  Object.assign(zhRecords, {
  "omniray2026": [
    "单张中心相机 RGB 图像；无需相机类型标签或实测内参。",
    "相机坐标下的稠密三维点图、单位射线和正径向距离，整体尺度未确定。",
    "相对几何；作者逐图用中位数尺度对齐，不能声称恢复绝对米制尺度。",
    [
      "论文于 2026-10-22 首次提交，属于本轮新增论文，不是旧文补录。",
      "官网明确标注代码与模型为 TBD；截至 2026-10-26，Code、Demo、Checkpoint 按钮实际跳转 arXiv 页面，不代表实现或权重已发布。",
      "第 4.3 节及表 2 按真值和预测径向距离中位数之比逐图对齐所有方法。对齐后结果不能称为绝对公制精度。",
      "适用中心相机，即射线须共享一个视点；不能由 any-camera 名称推断已验证非中心拼接 rig。",
      "训练源为 2D3DS 与 360Loc 全景和采样镜头视图；留出的 GoPro／折反射镜头与未见过的 PanoCity／CO3Dv2 属于不同评测范围。",
      "论文按作者协议比较 UniK3D、DA3 等；已查原文与官网未发现直接 DAP 比较。单图点图不提供连续轨迹。"
    ]
  ],
  "omnivloc2026": [
    "ERP 查询序列、预建公制位姿标注全景参考地图；完整模式另用对齐的 IMU／运动先验。",
    "既有地图坐标系下的绝对六自由度查询位姿／轨迹、查询尺度与局部 BA 地标。",
    "公制尺度继承参考地图坐标，由多个固定参考位姿修正逐查询 DAP 尺度，不能只凭单图深度保证。",
    [
      "这是针对预建位姿标注拓扑度量地图的定位，不是从未知场景自行恢复公制尺度的独立单目 SLAM。",
      "公制尺度由参考地图相机位姿锚定；多个固定地图节点共同修正逐查询 DAP 尺度。地图不存预三角化的三维地标。",
      "完整流程使用 IMU 和时间运动先验；Ours-NoSeq 评测关闭查询间处理与 IMU，属于另一输入设置。",
      "360Loc 不含实测 IMU，论文由真值轨迹加噪声模拟 IMU。自采数据的参考位姿来自商业激光视觉建图系统，不是独立动捕真值。",
      "论文按 1 Hz 查询评测；C++/ONNX 的 1.30 Hz 是作者报告，未在本机测量，也不构成高频腕部跟踪证据。",
      "论文称代码与自采数据将在正式发表后发布；未核实作者链接的实现、检查点、安装环境或许可。",
      "全局地图检索和重定位不能当作更新固定参考地图的独立回环模块。"
    ]
  ]
});
  Object.assign(specifications, {
  "omniray2026": {
    "input": {
      "frames": "单张中心相机 RGB；不输入相机类型或实测标定。",
      "projection": "明确评测完整 ERP、针孔及鱼眼；留出测试的 Nayar 折反射图是环形像面，不能等同 ERP。",
      "intrinsics": "描述的推理不需要内参或畸变参数，而是直接预测逐像素单位射线。",
      "resolution": "论文训练从 896×1792 ERP 到 512×512 镜头裁图，token 上限 8192；公开推理缩放与 API 尚待发布。",
      "extrinsics": "不需要；假设所有射线共享单一中心视点。",
      "imu": "无需。",
      "gravity": "没有实测重力输入；全景训练采样保持源地平线重力对齐。",
      "synchronization": "单图模型，无时间同步输入。"
    },
    "output": {
      "primary": "相机坐标下的稠密三维点图、单位射线和正径向距离，整体尺度未确定。",
      "point_map": "P(u)=rho(u)×d(u)；d 为单位相机射线，rho 为对应径向距离。",
      "normal": "未记录独立法线输出头。",
      "confidence": "未记录经过标定的不确定性或置信度输出头。",
      "camera_parameters": "组合式稠密射线场；未核实公开的参数化内参 API，也不输出相机外参。",
      "depth_convention": "rho 是沿单位射线的正欧氏距离，不是光轴 Z；P=rho×d。点图与距离具有整体尺度不确定性，具体保存约定尚无法由公开代码核实。",
      "metric_status": "整体尺度未确定；所有重建方法均逐图进行中位数尺度对齐，不能作为绝对公制精度依据。",
      "pose_output": "未记录相机位姿、连续轨迹或 SLAM 状态输出。",
      "runtime": "未进行本机推理计时或峰值显存测量；8 张 A40 是训练配置，不是推理要求。"
    }
  },
  "omnivloc2026": {
    "input": {
      "frames": "ERP 查询图像与预建公制位姿标注全景地图；完整模式使用时间对齐的 IMU／运动先验。",
      "projection": "完整 ERP 入口；六个 cubemap 面用于内部 SuperPoint／LightGlue 特征处理，几何优化回到球面。",
      "intrinsics": "ERP 像素到单位球面射线映射；未核实通用原始鱼眼入口。",
      "extrinsics": "地图参考位姿须在共同公制坐标系；相机—IMU 标定与原始拼接条件需以正式实现核查。",
      "imu": true,
      "resolution": "未核实公开推理张量接口；论文按 1 Hz 处理查询。",
      "synchronization": "完整模式需相机／IMU 时间对应；方法图示 200 Hz IMU。"
    },
    "output": {
      "primary": "既有地图坐标系中的绝对六自由度相机查询位姿／轨迹、查询尺度及局部 BA 地标。",
      "point_map": "内部使用 DAP 查询点和局部地标执行球面 PnP／BA；未核实独立稠密地图导出。",
      "camera_parameters": "输出查询位姿和正的逐查询深度尺度；地图节点位姿保持固定。",
      "confidence": "分层一致性剔除，不是已标定的位姿不确定性。",
      "normal": "未记录直接法线输出。",
      "depth_convention": "DAP 提供内部 ERP 径向距离先验，正的逐查询尺度缩放其三维点和 PnP 平移；未核实独立保存深度产品或针孔 Z-depth API。",
      "metric_status": "公制位姿依赖预建公制位姿标注参考地图。",
      "pose_output": "是：预建公制地图框架下的绝对六自由度查询位姿。",
      "runtime": "论文报告 C++/ONNX 在 1 Hz 查询设置达到 1.30 Hz；完整硬件与公开依赖待核实，未做本机测量。"
    }
  }
});
  Object.assign(licenses, {
  "omniray2026": {
    "code": "未知：官方实现仍为 TBD。",
    "weights": "未知：官方模型／权重尚待发布。"
  },
  "omnivloc2026": "代码、权重与数据的发布许可待核实；论文公开分发不等于软件许可。"
});
  Object.assign(environments, {
  "omniray2026": "论文采用 DINOv2 ViT-L/14 与 DPT 距离头；编码器用 bfloat16，头与损失用全精度。可安装代码、依赖版本及推理平台尚待发布。",
  "omnivloc2026": "论文提及 C++/ONNX 加速；可安装的官方环境与完整硬件条件待核实。"
});
  Object.assign(families, {
  "panoramic topo-metric visual localization": "全景拓扑度量视觉定位"
});
  Object.assign(summaries, {
  "any3r2026": "Ray-conditioned angular encoding and solid-angle supervision fuse calibrated ERP, fisheye and pinhole views into radial depth, point maps and camera poses. Reconstruction remains up to scale; inference code and weights are released.",
  "dex2026": "Lightweight feature modulators adapt frozen perspective models to raw fisheye range prediction and segmentation using synthetic-warp alignment. Full ERP support is unverified; the official repository is still license-only.",
  "holorecon2026": "Couples ORB panoramic mapping with fine-tuned Pi3 geometry, verifies long-range Sim(3) connections and refines trajectory/dense geometry; scale remains ambiguous and processing is not real time."
});
  Object.assign(zhRecords, {
  "any3r2026": [
    "静态场景的一组 RGB 视图，可混合不同中心相机投影；论文训练使用 2–8 视图，公开接口接受视图集合。",
    "逐视图径向距离、置信度、局部／世界点图及相机到世界位姿，场景尺度任意。",
    "整体尺度任意；需要已知逐像素射线，不能将对齐误差当作绝对公制精度。",
    [
      "论文于 2026-10-26 首次提交；官网仓库将推理代码、权重、演示和评测发布日记为 2026-10-31。已检查真实模型／相机／导出源码及无需申请的 model.safetensors 文件清单，未下载权重。",
      "跨相机能力依赖已知射线，不表示免标定。公开模型未收到射线时会把每张图都当作 ERP，不会自动识别镜头。",
      "评测包含 13 种相机，其中训练见过 8 种、留出 5 种。主受控基准由全景重采样；ScanNet++ 和 FIORD 另测真实鱼眼镜头。",
      "几何仍有整体尺度歧义；重建评测先做相似变换和 ICP 对齐。以米报告的对齐误差不证明绝对公制推理。",
      "混合镜头视图不等于已标定的实体立体 rig；本条不代表连续 SLAM、时间跟踪或回环系统。",
      "顶层 LICENSE 为 MIT，但完整网络的 VGGT-Omega 派生组件与权重适用 FAIR 非商业研究许可，不能整体当作 MIT。",
      "已查一手来源未建立直接 DAP 比较；未进行本机模型推理或硬件性能复现。"
    ]
  ],
  "dex2026": [
    "单张原始鱼眼 RGB；分割配置另需文本类别。",
    "所选冻结深度模型加 DEX 输出稠密欧氏径向距离 R；独立分割配置输出类别相似度。",
    "尺度依赖基础／教师模型，不提供统一公制保证；相对与公制模型须分别核查。",
    [
      "补录 ECCV 2026 方法，首次提交于 2026-08-28；arXiv v2 于 2026-10-26 更新，并非本周首次发表。Springer 确认页码 245–265 和正式 DOI。",
      "论文摘要写代码可用，但截至 2026-11-02 作者仓库仅有 LICENSE，介绍仍为 coming soon；未核实可执行 DEX 源码或权重发布。",
      "DEX 是冻结深度／分割模型的适配器，不是单个通用米制权重。尺度依赖选用的教师／基础模型；MiDaS、DepthAnything 的相对分支与 UniDepthV2 的公制分支须区分。",
      "推理直接输入原始鱼眼 RGB，不需要实测标定或去畸变。训练需要标定后的透视图与合成 Kannala–Brandt 变换；评测的几何转换也使用已知标定。",
      "深度变体预测欧氏射线距离 R。ScanNet++ 评测用标定将 R 转回相机 Z，KITTI-360 则在 R 下评测，两种约定不能混用。",
      "真实鱼眼评测采用室内 ScanNet++ 与室外 KITTI-360；WoodScape 用于分割。未核实完整 ERP 输入，也未核实直接 DAP 比较。",
      "论文分析可由适配器激活解码畸变系数，但公开相机标定 API、点图导出与连续位姿／SLAM 状态均未核实。"
    ]
  ],
  "holorecon2026": [
    "单目完整 ERP 序列；所述重建方法不输入 IMU、LiDAR 或预建公制参考地图。",
    "全局校正的全景相机轨迹、稀疏地标与稠密点云重建。",
    "单目地图尺度仍不确定；附录明确仅在评测对齐时恢复公制尺度，轨迹采用全局 Umeyama Sim(3) 对齐。",
    [
      "外部输入是完整 ERP；内部共心透视渲染不构成独立针孔或原始鱼眼入口，也不提供公制立体基线。",
      "ORB 全景前端估计稀疏位姿与地标，微调 Pi3 的几何尺度拟合这些地标；稀疏地图本身仍有单目尺度自由度。",
      "以跨视图深度支持的 ORB 对应验证长程 Sim(3) 连接，经位姿图、观测融合与全景 BA 修正后，无需重跑 Pi3 即可更新缓存稠密几何。",
      "虚拟视图 Z-depth 必须先转为径向距离再投向 ERP；不能将同一 Z 数值直接当作相机中心距离。",
      "增量处理不等于实时；全局优化会暂停帧输入，严重模糊、长时间弱纹理与未显式建模的动态物体仍是局限。",
      "轨迹评测均进行全局 Sim(3) 对齐，稠密评测另允许 ICP；结果不能直接证明部署时的绝对公制精度或腕部精度。",
      "PanoRecon 的公制参考位姿由 ERP 相机组向 RTK 辅助 LiDAR 相机参考配准估计；重投影 RMSE 不是独立轨迹精度。",
      "原论文和官方项目提供场景及视频展示；未核实作者链接的估计器源码、微调检查点或可安装环境。"
    ]
  ]
});
  Object.assign(specifications, {
  "any3r2026": {
    "input": {
      "frames": "静态场景的一组 RGB 视图，可混合不同中心相机投影；论文训练使用 2–8 视图，公开接口接受视图集合。",
      "projection": "明确直接接受完整 ERP、原始鱼眼（含超过 180 度）及针孔，不要求先转 cubemap。",
      "intrinsics": "需要每个视图的单位射线图，可由给定标定或近似镜头／视场生成；ERP 使用已知球面网格。模型不估计内参。",
      "resolution": "infer 输入 images 为 (S,3,H,W)、值域 [0,1]，rays 为 (S,H,W,3)。prepare_views 缩放并填充公共画布，patch 为 16；演示默认尺寸 512。",
      "extrinsics": "不提供视图间位姿，由网络在第一视图坐标系预测相机到世界变换。",
      "imu": "无需。",
      "gravity": "未记录实测重力输入。",
      "synchronization": "无 IMU 或 rig 同步输入要求；假设场景静态。"
    },
    "output": {
      "primary": "逐视图径向距离、置信度、局部／世界点图及相机到世界位姿，场景尺度任意。",
      "point_map": "local_points=depth×ray；world_points 由预测的相机到世界位姿变换得到。",
      "normal": "未记录独立法线头。",
      "confidence": "depth_conf (S,H,W) 是学习分数，不是经过标定的物理误差界。",
      "camera_parameters": "camera_poses (S,4,4)，以第一视图为参考；内参／射线由外部提供。",
      "depth_convention": "depth 为沿给定单位射线的距离 X=d×R，不是光轴 Z；距离与平移均保留任意整体尺度。",
      "metric_status": "整体尺度不确定；论文重建精度使用相似变换与 ICP 对齐，以米报告的对齐误差不是绝对公制能力。",
      "pose_output": "输出视图集合在第一视图坐标系下的相机到世界位姿；不含在线里程计状态或回环系统。",
      "runtime": "作者报告 RTX 5090 上 32 张 512×512 视图耗时 1.1 秒、128 张耗时 9 秒并占 17.7GB；本站未复现，也不是连续 SLAM 帧率。"
    }
  },
  "dex2026": {
    "input": {
      "frames": "单张原始鱼眼 RGB；分割另需文本类别标签。",
      "projection": "DEX 实际评测原始鱼眼；没有完整 ERP 接口或基准证据。透视图用于训练教师，不能据此声称已发布统一输入接口。",
      "intrinsics": "推理不需要实测标定或去畸变；训练目标需要透视内参与合成 KB 变换。",
      "resolution": "论文评测：ScanNet++ 为 462×616，KITTI-360 为 700×700；公开推理尺寸/API 尚未发布。",
      "extrinsics": "所描述的单图推理不需要外参。",
      "imu": "无需。",
      "gravity": "未记录实测重力输入。",
      "synchronization": "单图模型，无时间或外部传感器同步输入。"
    },
    "output": {
      "primary": "所选冻结深度模型加 DEX 输出稠密欧氏径向距离 R；分割是另一个任务配置。",
      "point_map": "未核实已发布的直接点图头或导出器；恢复公制点需要正确相机射线及公制基础模型／尺度。",
      "normal": "未记录独立法线头。",
      "confidence": "DEX 未记录新增且经过物理标定的深度不确定性头。",
      "camera_parameters": "论文分析由激活解码 KB 畸变系数；公开推理 API 未发布。",
      "depth_convention": "深度变体采用欧氏射线距离 R，而非光轴 Z。训练将透视教师 Z 转成 R；ScanNet++ 评测用 KB 标定转回 Z，KITTI-360 在 R 下配合 MEI 几何评测。",
      "metric_status": "尺度依赖基础／教师模型；MiDaS、DepthAnything 与 UniDepthV2 的尺度口径不同，不能赋予统一米制保证。尚未核实 DEX 权重发布，实际检查点约定暂无法核查。",
      "pose_output": "未记录相机位姿、轨迹或 SLAM 状态输出。",
      "runtime": "未进行本机计时或峰值显存测试；4 张 RTX3090、8 个 epoch 是训练配置，不是推理需求。"
    }
  },
  "holorecon2026": {
    "input": {
      "frames": "单目完整 ERP 序列；所述重建方法不输入 IMU、LiDAR 或预建公制参考地图。",
      "projection": "ERP 稀疏跟踪与全景 BA；内部校准透视视图共享每张全景的光心和固定相对旋转。",
      "intrinsics": "使用已知 ERP—球面映射及虚拟视图渲染内参与旋转；未确认任意原始鱼眼入口。",
      "extrinsics": "虚拟视图相对全景的旋转固定，不构成物理立体基线。",
      "imu": false,
      "resolution": "未核实公开推理接口；采用 16 关键帧窗口，相邻窗口共享 4 帧。",
      "synchronization": "有序单目帧；不要求 IMU 或同步深度传感器流。"
    },
    "output": {
      "primary": "全局校正的全景相机轨迹、稀疏地标与稠密点云重建。",
      "point_map": "微调 Pi3 局部几何缓存在来源相机坐标系，全局校正后重新标定尺度与放置。",
      "camera_parameters": "每张全景一个位姿与局部深度尺度；Sim(3) 连接图之后执行 ERP BA。",
      "confidence": "连接的多视图几何一致性和鲁棒验证；未建立已标定不确定性输出。",
      "normal": "未核实独立法线接口。",
      "depth_convention": "Pi3 虚拟视图几何提供光轴 Z-depth；ERP 特征提升使用 d = s × Z × ||K^-1 p||，尺度锚定单目稀疏图，未锚定真实米制。",
      "metric_status": "单目尺度不确定；评测进行 Sim(3) 对齐。",
      "pose_output": "是：单目重建坐标系中的估计轨迹与全局校正；不是独立公制位姿。",
      "runtime": "尚非实时。作者使用 RTX PRO 6000 Blackwell；YUTO MMS C 主要阶段合计 181.38 分钟，另不计预处理和导出。触发全局优化时暂停帧输入；未做本机计时。"
    }
  }
});
  Object.assign(licenses, {
  "any3r2026": {
    "code": "原创工具采用 MIT；VGGT-Omega 派生主干与聚合器采用 FAIR 非商业研究许可，运行完整模型受其限制。",
    "weights": "继承 VGGT-Omega 的 FAIR 非商业研究许可，并非 MIT。"
  },
  "dex2026": {
    "code": "作者仓库仅有 Apache-2.0 LICENSE；DEX 可执行源码未发布。",
    "weights": "未知：未核实 DEX 权重或其独立许可。"
  },
  "holorecon2026": "论文采用 CC BY-NC-SA 4.0；未核实官方实现、微调权重及软件许可。"
});
  Object.assign(environments, {
  "any3r2026": "Python ≥3.10、torch≥2.3、numpy、Pillow、safetensors、huggingface_hub≥0.23。模型元数据列出 11.5 亿参数、4.6GB 全精度权重；建议 bfloat16 GPU，旧 CUDA 设备可用 float16，源码也有 CPU 路径。本站未下载权重或执行推理。",
  "dex2026": "论文实现采用 Adam、学习率 1e-3、内部秩 20，深度 batch 32，在 4 张 RTX3090 上训练 8 个 epoch。可安装依赖与推理平台尚未发布。",
  "holorecon2026": "作者报告 RTX PRO 6000 Blackwell、双精度全景 GPU BA 和 Holo360D 微调 Pi3；可安装官方环境及检查点待核实。"
});
  Object.assign(families, {
  "calibrated multi-view relative reconstruction": "已标定多视图相对重建",
  "hybrid panoramic sparse and feed-forward reconstruction": "全景稀疏与前馈几何混合重建"
});
  zhRecords.vggt_omega[3].push("arXiv v2（2026-10-25）修正了表 1、表 2 中 Ours-1B 的位姿与深度结果；10B 行与架构描述不变，不代表新增投影支持或新模型发布。");
  zhRecords.omniray2026[3][0]="论文于 2026-10-22 首次提交，已在 10 月 26 日收录；11 月 2 日复查项目及发布链接，不重复新增论文。";
  zhRecords.omniray2026[3][1]="截至 2026-11-02，官网仍标注代码与模型为 TBD。Code 链接现指向仅含项目网页和预计算点云浏览器的仓库，README 明确模型实现将在发表后开源；Checkpoint 链接返回 HTTP 401，未核实权重发布。";
  families["single-image fisheye depth adaptation"]="单图鱼眼深度适配";
  Object.assign(summaries, {
  "pvdepth2026": "Adapts DepthCrafter to full-ERP video with progressively sphere-aware noise and cube-rectified temporal features. Released outputs are temporally consistent relative inverse radial distance, with scale-and-shift ambiguity; code and UNet weights are available.",
  "openvio2026": "MIT-licensed MSCKF-style VIO combines persistent sparse landmarks with direct stitched-ERP mono or calibrated pinhole/fisheye mono/stereo inputs. It requires IMU and estimates timing/extrinsic/stitch corrections, without loop closure or dense depth."
});
  Object.assign(zhRecords, {
  "pvdepth2026": [
    "通过公开通用推理入口输入有序 ERP RGB 帧、ERP 视频或单张 ERP。",
    "时间一致的相对逆径向距离视频，保存为 *_disparity.npy，每个输入帧对应一张图，并可输出 PNG／MP4 可视化。",
    "逆径向距离保留尺度与偏移歧义，评测逐视频对齐；不输出绝对米制深度。",
    [
      "PMLR306卷114962–114986页及ICML2026官方会议列表已确认正式出版。arXiv 首次上传为2026-11-05，但公开 UNet 仓库创建于2026-07-23，不能称为11月新发布模型；此前只是待核实候选，尚无重复的规范方法条目。",
      "公开入口接受单张 ERP、ERP 图像文件夹或 ERP 视频，保存 *_disparity.npy 相对逆深度。输出取 VAE 三通道均值；全局最小／最大归一化仅用于可视化。",
      "预测在逆径向距离空间保留尺度与偏移歧义；没有内参、已知基线、位姿或 IMU 输入来恢复绝对尺度。内部 cubemap 不证明原始鱼眼或独立针孔接口。",
      "9月10日评测修正区分当前默认 bounded 与论文复现 legacy：两者均对每段视频进行 LAD2 逆距离尺度＋偏移对齐；bounded 在取倒数前设下界，再将深度限制到[0.1,80]米。不同协议分数不可直接混用。",
      "论文仅用室外 PanoCARLA 训练，主要评测留出 Town02/10；室内展示为定性结果，未作室内定量深度验证。强反射和扩散计算开销仍是局限。",
      "真实视频重投影评测使用 ViPE 估计位姿，并将其他方法对齐到 ViPE 深度，也另测MapAnything位姿。这些是估计参考，不是独立深度或位姿真值。",
      "已核实真实推理、两阶段训练、评测源码和无需申请的 UNet safetensors 文件清单。完整推理另需 Stable Video Diffusion 基础组件及其独立获取／许可条件；本站未下载权重或运行推理。",
      "原创 PVDepth 组件为 Apache-2.0，但 DepthCrafter 派生推理组件与权重保留学术、研究、教育用途限制，禁止商业或生产用途，不能将完整栈统称宽松 Apache-2.0。",
      "表2比较 DA-2、UniK3D、PanoDA、DepthAnywhere 及视频／优化基线；已查原文未建立直接 DAP 比较。"
    ]
  ],
  "openvio2026": [
    "单目或同步双目图像，加陀螺仪和加速度计。拼接 ERP 模式为单路全景＋IMU；双目仅支持针孔／鱼眼相机对。",
    "米制视觉惯性 IMU 轨迹、滤波状态、稀疏持久地标及导出的关键帧／观测，不输出稠密深度图。",
    "依赖标定 IMU 与已知重力的米制视觉惯性尺度；全局位置／偏航参考仍任意，实体双目仅适用于针孔或鱼眼模式。",
    [
      "论文于 2026-10-30 首次提交，本轮回溯补录，不是本周首次发表；固定版本 997de9b8a66a372ab5b15506a1bde957592ad356 已包含真实估计器、相机模型、配置、可选 ROS 节点与 MIT 许可。",
      "三种公开模式须区分：ERP＋IMU 为单目；针孔／鱼眼可选单目或带实体基线的双目＋IMU。拼接 ERP 内含两个鱼眼镜头不代表另有 ERP 双目模式。",
      "完整 ERP 可直接输入，无需外部针孔适配。PanoAir 配置排除极区跟踪，使用单参数角度拼接修正及镜头间曝光时延；不等于任意 rig 去畸变或通用标定。",
      "米制尺度依赖标定传感器单位、已知重力大小及视觉惯性可观测性；全局位置／偏航参考仍任意。双目另有实体标定基线，不能据此宣称独立绝对全局精度或腕部精度。",
      "原文明确不包含回环与地图复用。短时遮挡后找回局部地标不等于全局回环；关键帧导出只是扩展接口。",
      "仅维护所选稀疏逆深度地标，不提供稠密深度图、米制深度模型、高斯地图或表面网格。",
      "PanoAir 每段仅运行一次，排除前 12.5 秒，刚体对齐后平均 ATE 为 1.14 米；在线标定无独立参考值。拼接先验来自同一数据集较早的在线估计，未用真值，但不能称为完全未调参的零样本标定。",
      "本轮未编译或运行估计器；输入帧率不等于推理吞吐，未声称可比较的本机速度或峰值内存。"
    ]
  ]
});
  Object.assign(specifications, {
  "pvdepth2026": {
    "input": {
      "frames": "通过公开通用推理入口输入有序 ERP RGB 帧、ERP 视频或单张 ERP。",
      "projection": "明确直接输入完整 ERP；内部共心 cubemap 时序分支不产生物理立体基线，也不证明原始鱼眼或独立针孔入口。",
      "intrinsics": "不要求实测针孔内参或畸变参数；采用 ERP—球面／cubemap 的已知投影几何。",
      "resolution": "默认宽1024，高度等比例并对齐64倍数；2:1 ERP 为1024×512。论文训练640×320、评测1024×512；默认窗口110帧、重叠25帧。",
      "extrinsics": "深度推理不输入相机位姿或外部地图。",
      "imu": "无需。",
      "gravity": "未记录实测重力输入。",
      "synchronization": "仅有序 RGB，无外部传感器同步输入；可视化帧率不是推理吞吐率。"
    },
    "output": {
      "primary": "时间一致的相对逆径向距离视频，保存为 *_disparity.npy，每个输入帧对应一张图，并可输出 PNG／MP4 可视化。",
      "point_map": "已查推理入口未核实直接点图或公制三维导出头。",
      "normal": "未记录独立法线输出头。",
      "confidence": "未记录经过标定的深度置信度或不确定性输出。",
      "camera_parameters": "不预测内参、外参或相机轨迹。",
      "depth_convention": "保存的 disparity 是带仿射歧义的逆径向距离，不是米制 range 或光轴 Z。PanoCARLA 真值先从 Z 转为欧氏径向距离再拼接；评测在逆距离空间拟合尺度和偏移，再取倒数。",
      "metric_status": "相对／仿射歧义逆深度；评测借助参考深度为整个视频片段拟合一对尺度与偏移，不代表部署时能恢复公制。",
      "pose_output": "未记录相机位姿、轨迹或 SLAM 状态输出。",
      "runtime": "扩散模型，未核实实时性。作者 README 报告110帧1024×512约31GB显存，较慢的顺序 CPU 卸载约10GB；本站未做速度或显存复现。"
    }
  },
  "openvio2026": {
    "input": {
      "frames": "单目或同步双目图像，加陀螺仪和加速度计。拼接 ERP 模式为单路全景＋IMU；双目仅支持针孔／鱼眼相机对。",
      "projection": "双镜头 360 相机已拼接的完整 ERP，或已标定的针孔径向切向模型、等距鱼眼；都是已发布的外部输入模式，不是内部 cubemap 视图。",
      "intrinsics": "给定针孔／鱼眼内参。ERP 使用图像尺寸和单参数镜头角度拼接修正 k，可在线细化。",
      "extrinsics": "配置提供相机—IMU 初始外参并可在线细化；双目还需给定实体相机间变换与基线，ERP 模式为单目。",
      "imu": true,
      "gravity": "使用已知重力大小和标定的 IMU 噪声；初始化在充分运动下估计重力方向、速度及偏置。",
      "resolution": "PanoAir 配置为 1280×640 ERP、30Hz 输入；TUM-VI 测试为 512×512 鱼眼。没有张量模型接口或稠密深度分辨率。",
      "synchronization": "需要图像与 IMU 时间戳；在线估计相机—IMU 时延，双镜头 ERP 还建模镜头间曝光时差；双目图像按相同时间戳配对。"
    },
    "output": {
      "primary": "米制视觉惯性 IMU 轨迹、滤波状态、稀疏持久地标及导出的关键帧／观测，不输出稠密深度图。",
      "point_map": "仅维护三角化或滤波的稀疏地标，在旋转锚点射线的局部坐标中使用逆深度；不是稠密 range 或 Z-depth 产品。",
      "camera_parameters": "相机—IMU 外参和时延修正；启用时还估计 ERP 拼接角度 k 与后镜头曝光时差，不等于任意镜头标定恢复。",
      "confidence": "滤波及关键帧位姿协方差与观测门限；不输出经过标定的稠密深度不确定性图。",
      "normal": "不输出法线。",
      "depth_convention": "没有稠密深度输出。稀疏地标在锚点观测旋转到局部 +Z 的坐标中用逆深度参数化；原始相机光轴 Z 与 ERP 径向距离不能互换。",
      "metric_status": "依赖标定 IMU 单位与已知重力大小的米制视觉惯性尺度；全局位置／偏航仍有规范自由度，不能当作独立绝对真值。",
      "pose_output": "初始化后输出图像曝光时刻的 IMU 位姿，以 TUM 的 time x y z qx qy qz qw 形式导出；关键帧保留观测及协方差。",
      "runtime": "未进行本机计时或峰值内存测量。PanoAir 的 30Hz 是输入频率，不是已核验处理速度；提供独立 C++ 与可选 ROS1/ROS2 节点。"
    }
  }
});
  Object.assign(licenses, {
  "pvdepth2026": {
    "code": "原创 PVDepth 组件为 Apache-2.0；DepthCrafter 派生推理部分仍限学术／研究／教育用途，禁止商业与生产用途，第三方许可分别适用。",
    "weights": "UNet 模型卡继承 DepthCrafter 与 Stable Video Diffusion 的许可；LICENSE-PVDEPTH 不额外授予模型权重商业权利。"
  },
  "openvio2026": {
    "code": "OpenVIO 官方 LICENSE 为 MIT；内含第三方依赖保留各自条款。",
    "weights": "不适用：所查特征式 VIO 不需要学习模型权重。"
  }
});
  Object.assign(environments, {
  "pvdepth2026": "官方使用 Python3.10、PyTorch2.6.0/CUDA12.4、Diffusers0.29.1、Transformers4.41.2、Accelerate0.30.1、xFormers0.0.29.post2。推理载入 PVDepth UNet 与 stabilityai/stable-video-diffusion-img2vid-xt 基础组件；默认5步去噪，可作模型／顺序 CPU 卸载。本站未运行推理。",
  "openvio2026": "C++17、CMake≥3.16、OpenCV≥4.0、Eigen≥3.4、libpng；内含 Ceres/spdlog，可选 GLFW/OpenGL 查看器。独立程序 build/bin/vio，并提供 ROS1 Noetic、ROS2 Humble/Jazzy 节点；构建脚本可能安装系统依赖，本轮未执行。"
});
  Object.assign(families, {
  "panoramic video relative inverse-depth estimation": "全景视频相对逆深度估计",
  "filter-based visual-inertial odometry with stitched ERP calibration": "带拼接 ERP 标定的滤波式视觉惯性里程计"
});
  zhRecords.pager[3].push("NeurIPS2026官方会议列表已独立确认完整论文标题。11月4日README提交补记的是9月24日录用信息，并非11月新录用或新增模型／相机支持；最终会议论文集DOI和页码仍未核实。");
  // Targeted LingBot-Depth source review, 2026-11-10.
  Object.assign(summaries, {
  "lingbot_depth2026": "Uses masked RGB-depth modeling to complete and refine metric Z-depth from RGB plus observed noisy or incomplete depth. Released inference requires a depth tensor; pinhole intrinsics enable derived points. Full-ERP and raw-fisheye support is unverified."
});
  Object.assign(zhRecords, {
  "lingbot_depth2026": [
    "单张 RGB 加必需的空间对齐已有深度图，可含噪声、空洞或稀疏采样；公开 forward 路径断言 depth 不得为 None。",
    "输出精化的稠密公制相机轴向 Z-depth，键为 depth，形状(B,H,W)，以输入的米制深度为条件。",
    "输出公制深度，以米制传感器输入和公制训练监督为条件；尚非已独立核实的纯 RGB 零样本公制估深接口，传感器尺度误差与域变化仍会影响结果。",
    [
      "论文为 Masked Depth Modeling for Spatial Perception，正式发表于 ECCV2026、LNCS17009卷453—470页，DOI10.1007/978-3-032-37035-8_25，出版社首次上线2026-09-09；arXiv v1 为2026-01-25。此次是补录旧遗漏，不是11月新发布。",
      "infer 签名虽将 depth_in 默认写为 None，forward 实际断言深度不得为 None；应按 RGB 加已有深度的补全接口理解，深度张量内的缺失采样不等于省略整个张量。",
      "RGB 与深度分别嵌入 patch 后联合注意力编码，再由上下文 RGB token 解码深度。源码将非有限深度归零，以大于0.01米作为深度 token 编码前的有效条件。",
      "输出是公制相机 Z；预测深度可不传内参，派生点云需要归一化针孔 K。未核实独立 range、相机估计、位姿、法线或校准置信度输出。",
      "论文4.2节将编码器迁移进 MoGe，移除深度嵌入分支和 ConvStack 解码器以做单目实验；该适配模型不能与当前 RGB-D 补全推理入口混同。",
      "主要任务是深度补全与精化。重建、跟踪、抓取及单目迁移是下游实验，不代表此模型本身输出 SLAM 状态；未确立与纯 RGB 的 DAP 在同一协议下的直接优劣比较。",
      "官方推荐 lingbot-depth-pretrain-vitl-14-v0.5；旧 v0.1 与稀疏深度补全权重另列。已核查公开无门控模型文件清单及推理源码，未下载权重或运行模型；所查99路径仓库树未找到训练代码。",
      "权重 v0.5 与 mdm/model/v2.py 文件名均不等于 LingBot-Depth2.0。后续 LingBot-Vision 介绍了 Depth2.0，但所查模型表仅发布骨干权重，不能据此确认完整2.0补全检查点已开放。",
      "训练含 FoundationStereo 估计的真实场景深度参考、理想渲染的合成深度以及公共数据；立体估计参考不等于独立实测真值，数据与模型许可及获取条件分别适用。",
      "代码与所查权重模型卡声明 Apache-2.0；LEGAL.md 规定代码注释以中文版本为准，第三方组件与原始数据仍按各自条款使用。",
      "已发布推理实现、示例、推荐 v0.5 及单独稀疏补全模型文件清单；所查仓库未找到训练代码。完整 LingBot-Depth2.0 补全模型仍未核实。"
    ]
  ]
});
  Object.assign(specifications, {
  "lingbot_depth2026": {
    "input": {
      "frames": "单张 RGB 加必需的空间对齐已有深度图，可含噪声、空洞或稀疏采样；公开 forward 路径断言 depth 不得为 None。",
      "projection": "所查接口为针孔 RGB-D 图像网格；尚无原始鱼眼或完整 ERP 推理路线证据。论文单目迁移实验属于另行适配的模型。",
      "intrinsics": "预测深度时可不传内参；派生点云需要归一化针孔 K：fx、cx 除以宽 W，fy、cy 除以高 H。不估计内参或畸变。",
      "resolution": "RGB 为[0,1]浮点张量(B,3,H,W)，深度为以米计的(B,H,W)，也接受无 batch 输入。内部 token 网格缩放后恢复原高宽；默认1200—3600个 token，resolution_level9 对应3600。",
      "extrinsics": "不输入相机位姿或地图；RGB 与深度的配准及传感器外参标定须在推理前完成。",
      "imu": "无需。",
      "gravity": "未记录实测重力输入。",
      "synchronization": "RGB 与传感器深度须在同一配准网格且时间对应；模型不标定或同步外部传感器，连续调用也不构成时序状态。"
    },
    "output": {
      "primary": "输出精化的稠密公制相机轴向 Z-depth，键为 depth，形状(B,H,W)，以输入的米制深度为条件。",
      "point_map": "仅提供内参时输出(B,H,W,3)的 points，由针孔反投影得到，并非独立学习点图头。",
      "normal": "公开 infer 接口中未核实表面法线输出。",
      "confidence": "若配置了 mask 头，则以0.5阈值输出二值有效掩码，不是校准置信度；apply_mask 可将无效深度和点设为正无穷。",
      "camera_parameters": "不预测内参、外参或相机轨迹。",
      "depth_convention": "深度为以米计的光轴 Z，不是欧氏径向距离。点转换为 X=(u-cx)Z/fx、Y=(v-cy)Z/fy、Z=depth，depth_scale 默认1.0；径向距离须取点范数。示例16位毫米深度先除以1000再输入。",
      "metric_status": "以传感器米制深度为条件的公制输出。",
      "pose_output": "不输出相机位姿、轨迹或 SLAM 状态。",
      "runtime": "单帧补全与精化，内部自适应缩放；作者记录 CUDA 推理。论文640×480、30FPS是视频采集设置，未证明模型具有该吞吐率；本站未复现速度、显存或精度。"
    }
  }
});
  Object.assign(licenses, {
  "lingbot_depth2026": {
    "code": "官方仓库为 Apache-2.0；LEGAL.md 规定代码中文注释优先，第三方依赖保留各自条款。",
    "weights": "所查官方 v0.5、旧 v0.1 与稀疏补全模型卡均声明 Apache-2.0；这些条款不证明完整 Depth2.0 模型已发布或获得相同许可。"
  }
});
  Object.assign(environments, {
  "lingbot_depth2026": "pyproject.toml 指定 Python≥3.9、torch==2.6.0、xformers==v0.0.29.post2，另需 torchvision、OpenCV、SciPy、NumPy、Pillow、huggingface_hub。入口为 mdm.model.v2.MDMModel；源码 use_fp16 实际启用 bfloat16 自动混合精度。本次未安装模型环境或运行推理。"
});
  families["RGB-D depth completion and refinement"]="RGB-D 深度补全与精化";
  // Verified weekly additions and releases, 2026-11-23.
  Object.assign(summaries, {
  "eg3602026": "A compact ERP student distills DAP and MoGe2 using geometry-adaptive teacher weights and spherical feature fusion. It predicts metric radial depth and emphasizes embedded efficiency; official code and weights remain unverified.",
  "s2dfvo2026": "Couples spherical bundle adjustment and learned radial-depth references for monocular tracking, with Sim(3) loop correction. Fisheye, ERP and pinhole are explicitly tested in the paper; scale-aligned evaluation and unpublished artifacts remain separate limitations.",
  "cosphereslam2026": "Collaborative ERP Gaussian SLAM uses spherical loop matching, global Sim(3) consensus and per-keyframe scale correction to merge agent maps. The result remains monocular-relative, includes offline server refinement, and estimator code is pending.",
  "defdvo2026": "A DPVO-style ERP odometry model adds spherical-prior deformable features, seam-aware optimization and spherical patch sampling. It estimates relative poses and sparse inverse radial range; loop closure is future work and the official repository is still README-only.",
  "sqrtvins3602026": "A Hilti2026 system combines calibrated dual-fisheye+IMU square-root VIO with loop/cross-view factors and non-causal GTSAM refinement. Its metric evidence comes from IMU and a real baseline; internal ERP descriptors do not establish full-ERP input.",
  "dex2026": "A frozen-backbone adapter predicts raw-fisheye depth. November10 releases MDE training/evaluation code and three adapter checkpoints, while segmentation remains pending. Default radial range, optional raw-Z training and GT scale/shift alignment are distinct."
});
  Object.assign(zhRecords, {
  "eg3602026": [
    "单张完整 ERP RGB；DAP 与 MoGe2 仅为训练教师，无需运行时输入。",
    "输出 ERP 网格上的稠密公制欧氏径向深度，由预测的公制逆深度取倒数得到。",
    "公制监督与教师提供学习尺度，评测无真值对齐；属于作者报告的公制预测，不代表本站独立验证绝对精度。",
    [
      "APPD 同时蒸馏 DAP 的 ERP 逆径向深度与 MoGe2 的 cubemap 逆径向深度；归一化平面拟合残差使平面视图获得更大的全景教师权重。",
      "训练含562815组合成有标签图对与73701张无标签真实全景；仿真监督和教师估计参考来源不同，教师不是传感器或独立真值。",
      "SCFF 以球面方向偏置和全景填充融合两个最粗编码层。所选 Figure3 是该模块图，不是整套系统总览。",
      "表3无真值对齐；DAP 在三个评测集的 AbsRel 均更低：0.137／0.072／0.195 对比 EG360 的0.173／0.094／0.237。价值是作者报告的效率与精度折中，不能写成精度超过 DAP。",
      "Jetson 计时不含I/O与CPU预处理，且采用各模型原生分辨率；轻量基线有重训练，基础模型直接用既有权重，不能把35FPS推广为机器人整条感知链路吞吐。",
      "原摘要承诺未来代码；未核实官方学生实现、检查点、API或许可，已公开 ZipDepth 基础模型不等于 EG360 发布。",
      "原摘要承诺未来开放代码；截至本轮未核实 EG360 学生实现、检查点及其许可，ZipDepth 基础权重不等于 EG360 已发布。"
    ]
  ],
  "s2dfvo2026": [
    "单路有序、已标定单目图像；主实验为原始鱼眼，V-A节另行测试针孔与 ERP 序列。",
    "估计相机轨迹与稀疏三维路标，DepthNet 同时提供用于尺度参考的径向深度图。",
    "DepthNet提供与训练有关的尺度参考，单目几何仍有规范歧义；轨迹经一次全局Sim(3)对齐，基础深度比较做中位数对齐，尺度一致不等于独立验证的绝对米制。",
    [
      "主鱼眼流程的ERP重映射本身不证明全景输入；V-A节另有TartanAirV2完整ERP及针孔深度／VO实验，因此三类相机均有论文证据。",
      "DepthNet先用UniDAC伪深度预训练，再作球面BA指导的光度训练；“无监督”不代表没有学习尺度先验或伪标签初始化。",
      "IV-C节对轨迹作一次全局Sim(3)对齐，表VII对基础模型深度作中位数对齐；这些数字不证明未对齐米制轨迹或直接超过DAP。",
      "论文确有几何回环验证与全局Sim(3)位姿图校正，标题写VO不代表没有回环。",
      "原始鱼眼需要标定以球面反投影／重映射，所述单目流程无需IMU或已标定双目基线。",
      "论文介绍NIO-Fisheye、Blender-Fisheye及派生ScanNet++／TartanAir划分，但承诺未来公布划分不等于数据已可下载。",
      "深度中位数可抑制孤立离群点，无法去掉系统偏差；低视差与纯旋转削弱路标深度，未声称已解决校准不确定性。",
      "已核查原论文；尚未核实官方系统、DepthNet权重与新增数据／划分的完整公开发布。"
    ]
  ],
  "cosphereslam2026": [
    "多台独立运动的全景相机提供单目ERP流，不给定初始智能体间位姿或尺度。",
    "输出逐关键帧相机到世界的相似变换、对齐智能体轨迹及融合3D高斯地图；局部球面深度辅助跟踪建图。",
    "相对单目几何加逐关键帧Sim(3)漂移校正；Metric3D学习先验不等于外部测量的米制全局尺度，论文将惯性／测距米制约束列为未来工作。",
    [
      "论文明确完整ERP输入；共心cubemap只是内部投影，不产生物理立体。多相机属性指不同真实智能体的相机流，而不是六个虚拟面。",
      "Metric3D仅提供早期深度先验，后续关键帧依赖多视图光流和回环；相似变换优化能减漂移，不能观测绝对米制尺度。",
      "服务器先用环描述子、倾角搜索与FFT偏航相关，再作全局Sim(3)一致性验证；实际倾角搜索配置有限，不能据任意朝向描述推断覆盖所有SO(3)变化。",
      "Holo360D的50段源视频派生200条虚拟智能体路线，5场景开发、45测试；360Loc用18条独立昼夜路线。派生协议不等于新原始数据发布或独立实测真值。",
      "A100全局细化离线运行；每智能体1Hz、局部建图耗时和服务器优化不能合成一个实时整链路速率。",
      "官方项目提供地图交互预览并承诺后续开放代码／基准工具；网页代码和资源不是估计器实现，尚无已核实完整代码或权重。",
      "官方项目只有论文、图像和交互地图预览，明确承诺后续公开代码及基准工具；未核实估计器实现和权重，网页源码不等于算法发布。"
    ]
  ],
  "defdvo2026": [
    "有序完整ERP RGB视频；不输入深度、IMU或运行轨迹。",
    "估计世界到相机轨迹，以及递归patch图中联合优化的稀疏逆径向距离。",
    "相对单目几何；训练位姿损失和轨迹评测均使用Sim(3)对齐。米制源标签与以米报告ATE不证明推理绝对米制。",
    [
      "论文明确外部完整ERP输入；TartanAir六个源面是共心渲染产品，不构成物理立体输入。",
      "稀疏逆径向距离替代逆光轴Z；patch候选限制在±75度纬度内以避极点，不能宣称每个球面像素都有稠密深度。",
      "仅用TartanAirV2合成ERP训练；真实360DVO基准是SfM参考，不是独立跟踪真值，两个TartanAir评测划分分别保留。",
      "训练位姿损失与ATE均作Sim(3)对齐；论文支持相对轨迹精度，未证明绝对米制或直接DAP深度优劣。",
      "论文明确将回环与全局优化列为未来工作，因此按VO收录，不标为已有回环SLAM。",
      "摘要称代码可用，但官方main提交ebb70e4下只有README并写即将发布；未核实估计器、权重或许可。",
      "WACV2027录用来自作者arXiv说明，最终论文集未核实，不当作已经出版或重复新条目。",
      "摘要称代码可用，但已核实官方main只有README并写即将发布；估计器、权重和许可尚未开放核实。"
    ]
  ],
  "sqrtvins3602026": [
    "Hilti2026平台提供的同步前／后原始鱼眼双流＋IMU，不输入LiDAR或深度图。",
    "输出局部公制cam0视觉惯性轨迹，再经回环／跨相机约束和非因果GTSAM批优化校正。",
    "标定IMU提供局部公制VIO，已知相机基线和跨视图约束支持强正则全局尺度修正；全局原点和偏航仍需规范选择。",
    [
      "“360”硬件名指双原始鱼眼＋IMU；内部ERP描述子视图不证明独立完整ERP或针孔入口。",
      "非零真实相机基线提供跨视图米制约束，与共心虚拟面不同；不向本系统输入LiDAR或稠密深度。",
      "最终轨迹非因果，后续回环与BA会修正过去位姿，不能把挑战优化轨迹当作零延迟在线VIO流。",
      "报告使用挑战估计参考轨迹／平面图协议；与平面图对齐或排名说明不独立验证参考精度。",
      "sqrtVINS是已有前端，本报告介绍不同的双鱼眼挑战配置与后端，不是底层前端重新发表。",
      "尚未确立作者链接的完整挑战实现、权重组合和许可；文中ROS2工作区描述不等于已验证代码发布。",
      "已核查技术报告，尚未确立作者链接的完整挑战实现、权重组合及再利用条款；文中ROS2工作区描述不等于已核实发布。"
    ]
  ],
  "dex2026": [
    "单张原始鱼眼RGB用于已发布深度适配；分割的文本类别输入仍是论文能力，代码待发布。",
    "默认发布深度配置由冻结基础模型＋DEX输出欧氏径向距离R；显式以output_reference_frame=depth重训练则改为原始Z，分割不在已核实MDE发布范围。",
    "尺度随骨干／教师及权重变化：相对MiDaS／DepthAnything和公制UniDepthV2须区分。公开评测逐图拟合真值尺度与偏移，不证明未对齐的米制精度。",
    [
      "ECCV2026身份及arXiv v2未变；11月10日是在此前仅LICENSE核查之后新增深度实现与权重，不是新论文。",
      "已查main.py／train.py／eval.py／model.py及深度评测／转换源码；README明确当前仅开放单目深度，开放词汇分割仍即将发布。",
      "公开无门控Rit888/DEX在ec31e44修订列出dex_unidepth.pth、dex_midas.pth、dex_depthanything.pth，均为适配权重，冻结基础模型另行获取。",
      "UniDepth包装器实际导入UniDepthV2并加载lpiccinelli/unidepth-v2old-vits14；不能以旧训练环境或泛称UniDepth代替确切发布版本。",
      "默认distance模式为径向range，显式depth模式训练保留原始Z；ScanNet++评测把R转Z，KITTI-360评测R。预测免标定不代表训练／评测几何转换不需标定。",
      "实际评测先水平翻转平均，再逐图作最小二乘尺度＋偏移对齐。ScanNet++对齐／评分0.01—20米；KITTI-360对齐0.5—40米、评分0.01—80米，不是未对齐公制证据。",
      "新公开DEX_KITTI360_Eval模型卡描述400图及400张1400×1400、float32米制径向距离图，零表示无效；这是KITTI-360派生评测子集，不是新独立采集或自动等于稠密实测真值，本轮未下载载荷。",
      "LICENSE与权重模型卡声明Apache-2.0，但同一README限定研究用途；保留尚未澄清的适用范围冲突，不宣称全栈宽松许可。",
      "本次发布仍未核实完整ERP、直接DAP比较、独立校准不确定性或连续位姿输出。",
      "部分发布：11月10日开放单目深度训练／评测与三种适配权重，开放词汇分割代码仍待发布。"
    ]
  ]
});
  Object.assign(specifications, {
  "eg3602026": {
    "input": {
      "frames": "单张完整 ERP RGB；DAP 与 MoGe2 仅为训练教师，无需运行时输入。",
      "projection": "学生模型直接接受完整 ERP；训练中的 cubemap 教师不证明学生支持原始鱼眼或独立针孔输入。",
      "intrinsics": "ERP 推理未要求实测镜头标定；训练使用已知球面及虚拟90度 cubemap 几何。",
      "resolution": "论文以512×1024 ERP训练；效率比较采用各模型原生输入分辨率，尚未核实公开 resize/API。",
      "extrinsics": "单图推理无需实测位姿或地图。",
      "imu": "无需。",
      "gravity": "训练中 TartanAir 全景离线转正；未记录运行时实测重力输入。",
      "synchronization": "单图输入；拼接质量由外部流程负责。"
    },
    "output": {
      "primary": "输出 ERP 网格上的稠密公制欧氏径向深度，由预测的公制逆深度取倒数得到。",
      "point_map": "未核实公开点图头或导出器；尺度有效时可结合球面射线派生三维点。",
      "normal": "未记录表面法线输出。",
      "confidence": "未记录校准深度置信度输出。",
      "camera_parameters": "不估计标定或相机轨迹。",
      "depth_convention": "论文3节以 D=1/s 定义输出；MoGe2 的 cubemap 光轴 Z 先转换为径向距离再蒸馏逆距离。最终 ERP 为 range；天空教师目标设为1000米，并非天空实测有限距离。",
      "metric_status": "学习公制尺度，论文评测不使用真值对齐。",
      "pose_output": "不输出相机位姿、轨迹或 SLAM 状态。",
      "runtime": "作者报告：重参数化后6.593M参数、23.492GFLOPs，在 Jetson Orin NX16GB MAXN、PyTorch eager、AMP FP16、batch1下28.509ms／35.08FPS；预热后300次前向均值，不含I/O与CPU预处理，本站未复现。"
    }
  },
  "s2dfvo2026": {
    "input": {
      "frames": "单路有序、已标定单目图像；主实验为原始鱼眼，V-A节另行测试针孔与 ERP 序列。",
      "projection": "鱼眼内部重映射到 ERP；表XIV—XV还单独评测 TartanAirV2 的 ERP／针孔深度与VO，三类支持并非仅由内部重映射推断。",
      "intrinsics": "需要所选中心相机的投影／反投影与标定；鱼眼覆盖统一、Kannala–Brandt、多项式及等距模型。",
      "resolution": "主 DepthNet 以512×512重映射图和10帧训练窗口训练；独立 ERP／针孔实验尺寸尚无公开 API 可核对。",
      "extrinsics": "所述单目推理不要求多相机基线、外部地图或已知运行轨迹。",
      "imu": "无需。",
      "gravity": "未记录IMU或实测重力输入。",
      "synchronization": "单路有序图像，无多相机或外部传感器同步要求。"
    },
    "output": {
      "primary": "估计相机轨迹与稀疏三维路标，DepthNet 同时提供用于尺度参考的径向深度图。",
      "point_map": "优化稀疏路标；未核实独立稠密点图头或公开导出器。",
      "normal": "未记录法线输出。",
      "confidence": "没有校准的深度／尺度不确定性输出，论文将不确定性感知正则列为未来工作。",
      "camera_parameters": "使用已知投影，估计相机位姿而非未知传感器内参。",
      "depth_convention": "深度为单位射线上的欧氏径向距离；球面BA约束路标与 DepthNet 的深度中位数，而非逐点强制相等，range不等于光轴Z。",
      "metric_status": "学习深度提供尺度参考，轨迹按全局Sim(3)对齐评测。",
      "pose_output": "输出单目估计轨迹和回环后位姿；绝对米制尺度未获独立验证。",
      "runtime": "作者报告在 Core Ultra9 285K＋RTX5090、ONNX Runtime下约10FPS；局部建图和已验证回环校正另有异步开销，本站未复现。"
    }
  },
  "cosphereslam2026": {
    "input": {
      "frames": "多台独立运动的全景相机提供单目ERP流，不给定初始智能体间位姿或尺度。",
      "projection": "外部直接输入完整ERP，内部重采样为六个共心90度cubemap面；未核实原始鱼眼或独立针孔入口。",
      "intrinsics": "使用已知ERP球面几何、虚拟面固定旋转与标定；真实镜头和拼接标定由外部完成。",
      "resolution": "局部跟踪为6×256×256，局部ERP建图1024×512，离线全局细化2048×1024。",
      "extrinsics": "智能体间变换由重叠观测估计，不是已标定刚性rig；虚拟cube面共享光心且旋转固定。",
      "imu": "无需。",
      "gravity": "未记录实测重力输入。",
      "synchronization": "可跨会话通过重访匹配，不要求硬同步相机rig；需场景重叠与静态结构。"
    },
    "output": {
      "primary": "输出逐关键帧相机到世界的相似变换、对齐智能体轨迹及融合3D高斯地图；局部球面深度辅助跟踪建图。",
      "point_map": "高斯场景含三维均值，并非已核实的独立稠密点图网络头。",
      "normal": "未记录独立法线头。",
      "confidence": "回环方向权重建模不同误差来源，不是校准逐像素深度不确定性。",
      "camera_parameters": "估计智能体间／关键帧变换及尺度修正，不预测原始相机内参。",
      "depth_convention": "局部球面深度D:S²→R+和高斯渲染沿观测射线定义，不能用一个正光轴Z覆盖全景；Metric3D先验跨重叠面尺度对齐，代码未发布时无法核查实际Z转range及导出细节。",
      "metric_status": "单目尺度仍不确定，逐关键帧Sim(3)仅校正漂移。",
      "pose_output": "输出智能体估计轨迹及关键帧相似变换，全局单目尺度不可观。",
      "runtime": "作者报告每智能体在线1Hz输入、7.8GiB显存；A100上75k次、每步0.32秒的全局细化与对齐是离线的，尚非端到端实时协作SLAM，本站未运行。"
    }
  },
  "defdvo2026": {
    "input": {
      "frames": "有序完整ERP RGB视频；不输入深度、IMU或运行轨迹。",
      "projection": "特征、相关性与球面BA均处理2:1 ERP；未核实原始鱼眼或独立针孔模式。",
      "intrinsics": "由ERP尺寸定义球面映射：fx=W/(2π)、fy=H/π、主点为图心，不是实测针孔内参。",
      "resolution": "2048×1024训练源ERP按0.5倍处理；默认每帧192个patch、0.5倍推理，360DVO由3840×1920降为1920×960。",
      "extrinsics": "无需给定外参、相机基线或已有地图。",
      "imu": "无需。",
      "gravity": "未记录实测重力输入。",
      "synchronization": "有序单路图像，原视频10FPS与模型报告的7.1FPS推理不同。"
    },
    "output": {
      "primary": "估计世界到相机轨迹，以及递归patch图中联合优化的稀疏逆径向距离。",
      "point_map": "可由逆距离反投影稀疏patch几何，未核实独立稠密深度或点图产品。",
      "normal": "未记录表面法线输出。",
      "confidence": "学习匹配权重，不是已校准的深度置信度。",
      "camera_parameters": "估计位姿，不预测原始相机标定。",
      "depth_convention": "每个patch保存d=1/‖P‖，是全景欧氏逆径向距离，替换DPVO逆Z；水平残差按ERP宽度环绕，正逆距离不能当正相机Z。",
      "metric_status": "尺度不变／相对单目几何，训练和轨迹评测含Sim(3)对齐。",
      "pose_output": "输出相机估计轨迹，保留相似变换歧义。",
      "runtime": "作者在RTX A5000、192patch、1920×960下报告7.1FPS；全分辨率约450ms／帧，半分辨率约140ms／帧，本站未运行。"
    }
  },
  "sqrtvins3602026": {
    "input": {
      "frames": "Hilti2026平台提供的同步前／后原始鱼眼双流＋IMU，不输入LiDAR或深度图。",
      "projection": "两相机均用已标定EUCM；ERP仅用于内部描述子／数据库，未证明外部拼接完整ERP入口。",
      "intrinsics": "需要EUCM内参与畸变标定，后端在强正则下细化，不是免标定方法。",
      "resolution": "报告未提供已发布统一resize/API；应保持挑战原图与标定分辨率一致。",
      "extrinsics": "需相机间和相机—IMU标定及真实基线；后端在先验下细化共享E01。",
      "imu": "需要。",
      "gravity": "IMU为弱曼哈顿线模型提供竖直参考，水平方向不固定。",
      "synchronization": "需要挑战双鱼眼与IMU的时序和标定；前后相机具有真实基线，不是虚拟cubemap面。"
    },
    "output": {
      "primary": "输出局部公制cam0视觉惯性轨迹，再经回环／跨相机约束和非因果GTSAM批优化校正。",
      "point_map": "稀疏BA路标参与优化，未确立稠密深度或稠密地图产品。",
      "normal": "无法线输出头。",
      "confidence": "因子协方差和正则不等于校准稠密深度置信度。",
      "camera_parameters": "在先验下细化共享内参、外参和一个全局尺度修正。",
      "depth_convention": "未确立稠密深度输出；稀疏三角化路标及公制轨迹由标定双相机／IMU约束，不是学习式单目range或Z深度图。",
      "metric_status": "IMU与已知物理基线约束公制局部尺度。",
      "pose_output": "输出cam0轨迹；最终回环／BA细化导出使用未来观测，属于非因果。",
      "runtime": "报告未确立可复现端到端吞吐／延迟；最终轨迹依赖后续回环与BA，不能视为零延迟在线VIO，本轮未运行。"
    }
  },
  "dex2026": {
    "input": {
      "frames": "单张原始鱼眼RGB用于已发布深度适配；分割的文本类别输入仍为论文能力，代码待发布。",
      "projection": "已评测DEX直接输入原始鱼眼，未确立完整ERP接口；透视图用于训练教师，不等于已发布统一相机推理入口。",
      "intrinsics": "所述预测无需实测标定或校正；训练依赖已标定透视内参与合成KB变换，评测也需要标定做几何转换。",
      "resolution": "公开评测采用ScanNet++的462×616与KITTI-360的700×700裁剪，可配置尺寸并按骨干对齐；已有split／mask文件，本站未推理。",
      "extrinsics": "所述单图预测不要求外参。",
      "imu": "无需。",
      "gravity": "未记录实测重力输入。",
      "synchronization": "单张图像，无时序或外部传感器同步输入。"
    },
    "output": {
      "primary": "默认深度配置由冻结骨干＋DEX输出径向R；显式depth模式重训练则输出原始Z，分割不在已核实MDE发布范围。",
      "point_map": "未核实独立点图头或导出器；公制点需要正确射线与尺度。",
      "normal": "未记录独立法线头。",
      "confidence": "DEX未记录额外校准的深度不确定性头。",
      "camera_parameters": "论文分析可从激活解码畸变系数，但MDE发布中未核实独立标定导出API。",
      "depth_convention": "默认output_reference_frame=distance先将教师Z转R；显式depth训练保留原始Z。ScanNet++将默认R按KB标定转Z后评测，KITTI-360评测R，必须核对检查点／训练模式。",
      "metric_status": "骨干与检查点决定尺度，含相对和公制来源。",
      "pose_output": "不输出相机位姿、轨迹或SLAM状态。",
      "runtime": "未本地测量速度／显存；论文四张RTX3090训练配置不等于推理硬件要求。"
    }
  }
});
  Object.assign(licenses, {
  "eg3602026": {
    "code": "未核实可用实现的许可。",
    "weights": "未核实已发布权重及其条款。"
  },
  "s2dfvo2026": {
    "code": "未核实可用实现的许可。",
    "weights": "未核实已发布权重及其条款。"
  },
  "cosphereslam2026": {
    "code": "未核实可用实现的许可。",
    "weights": "未核实已发布权重及其条款。"
  },
  "defdvo2026": {
    "code": "未核实可用实现的许可。",
    "weights": "未核实已发布权重及其条款。"
  },
  "sqrtvins3602026": {
    "code": "未核实可用实现的许可。",
    "weights": "未核实已发布权重及其条款。"
  },
  "dex2026": {
    "code": "官方LICENSE为Apache-2.0，但同一固定README声明仅限研究用途，适用范围冲突尚未澄清；第三方基础模型与依赖保留各自条款。",
    "weights": "Rit888/DEX模型卡对三种适配权重声明Apache-2.0；基础模型另有条款，且仓库README含研究用途限制，模型卡不解决全栈权利范围。"
  }
});
  Object.assign(environments, {
  "eg3602026": "论文使用 PyTorch、RTX2080Ti训练，AdamW、AMP FP16；Jetson测试配置另列。未核实可安装的官方环境，本轮未运行模型。",
  "s2dfvo2026": "论文实现为C++、g2o／LM；ResNet18 DepthNet、SuperPoint、SphereGlue由PyTorch导出ONNX并以ONNX Runtime执行，公开构建配置未核实，本轮未运行。",
  "cosphereslam2026": "论文采用DROID-SLAM、Metric3D及高斯渲染，服务器A100离线细化；完整公开依赖与可复现安装环境尚未核实，本轮未运行。",
  "defdvo2026": "论文使用DPVO式递归图、DCNv2与GPU可微BA，H100训练120k步；官方可安装实现与权重尚未核实，本轮未运行。",
  "sqrtvins3602026": "报告采用sqrtVINS点线前端、SuperPoint／LightGlue、ELSED、Zero-DCE++、YOLO26、SALAD、GTSAM与ROS2；完整挑战工作区及组件许可未核实，本轮未运行。",
  "dex2026": "官方README使用Python3.8、torch2.2.0+cu118、torchvision0.17.0、torchaudio2.2.0及xformers0.0.24，typing-extensions<4.13、NumPy<2.0；UniDepth包装器加载unidepth-v2old-vits14，基础权重／数据另备。本轮未安装或运行。"
});
  families["efficient panoramic metric depth estimation"]="高效全景公制深度估计";
  families["spherical bundle adjustment with learned-depth reference and loop closure"]="带学习深度参考与回环的球面BA";
  families["multi-agent panoramic Gaussian SLAM with similarity-graph correction"]="带相似图校正的多智能体全景高斯SLAM";
  families["patch-based learning visual odometry with ERP seam-aware bundle adjustment"]="带ERP接缝球面BA的patch学习式里程计";
  families["dual-fisheye visual-inertial filtering with offline factor-graph refinement"]="双鱼眼视觉惯性滤波与离线因子图细化";
  families["single-image fisheye depth adaptation"]="单图鱼眼深度适配";
  zhRecords.pager[3].push("11月10日arXiv v3新增Holo360D评测列及消融／协议说明，原v2的9个DAP比较单元数值不变，包括Matterport3D360的δ₁例外；修订不等于新权重或新数据发布。原Figure2配图已固定指向PDF v2，与本地指纹一致。");
  zhRecords.okvis2x2025[3].push("11月11日官方提交a246c7a将等距、径向切向及针孔相机的参数向量检查由cols()改为size()；这是标定参数处理修复，不是新增ERP／相机模式，也未独立证明精度提升。");
  // Reviewed incremental evidence and releases: 2026-11-30.
  Object.assign(summaries, {
  "goldslam2026": "Fuses ERP, LiDAR and IMU for spherical tracking and Gaussian mapping, with blind-zone visual constraints, DAP-assisted initialization and depth-aware extension/pruning. Estimator source remains pending.",
  "defdvo2026": "A DPVO-style ERP odometry model with spherical-prior deformable features, seam-aware optimization and sparse inverse radial range. Training/evaluation code and weights released November26; monocular scale ambiguity and future loop closure remain."
});
  Object.assign(zhRecords, {
  "goldslam2026": [
    "按时间对齐的完整ERP RGB、米制LiDAR和IMU；不是纯RGB深度模型。",
    "输出世界系IMU估计位姿、惯性状态与增量3D高斯地图，可渲染ERP RGB和径向深度。",
    "LiDAR测距与IMU支持公制，DAP仅在测距重叠区校准，不能独立验证盲区几何。",
    [
      "完整ERP、LiDAR与IMU是外部输入，双鱼眼硬件不证明原始鱼眼、独立针孔或立体模式。",
      "LiDAR点面和惯性传播约束公制；盲区三角化光流方位补充PBU光度更新。",
      "DAP盲区径向深度经LiDAR重叠区中位数比例对齐，仍是预测，不是独立稠密GT。",
      "主重建比较用512×384、水平97度前视图；Depth-L1对可用LiDAR计算径向误差，不证明全球面盲区深度精度。",
      "WHOLE含20段室内外序列；论文AprilGrid端点参考不是全程轨迹GT，公开包明确不含GT和评测脚本。",
      "嵌入式降低分辨率和SH阶数，异步建图且4段OOM；回放、前端Hz和后端关键帧／秒须区分。",
      "未展示全局回环实现，名称SLAM不自动增加回环能力。",
      "固定官方提交仅8个README／项目演示文件；估计器、权重和实现许可仍待发布或核实。",
      "截至2026-11-30，论文／项目与WHOLE传感器包公开，GOLD-SLAM估计器仍待发布。"
    ]
  ],
  "defdvo2026": [
    "有序完整ERP RGB视频；不输入深度、IMU或运行轨迹。",
    "DPVO.terminate导出相机到世界轨迹，内部世界到相机patch图联合优化稀疏逆径向距离；导出顺序tx ty tz qx qy qz qw。",
    "相对单目几何；训练位姿损失和轨迹评测均使用Sim(3)对齐。米制源标签与以米报告ATE不证明推理绝对米制。",
    [
      "论文明确外部完整ERP输入；TartanAir六个源面是共心渲染产品，不构成物理立体输入。",
      "稀疏逆径向距离替代逆光轴Z；patch候选限制在±75度纬度内以避极点，不能宣称每个球面像素都有稠密深度。",
      "仅用TartanAirV2合成ERP训练；真实360DVO基准是SfM参考，不是独立跟踪真值，两个TartanAir评测划分分别保留。",
      "训练位姿损失与ATE均作Sim(3)对齐；论文支持相对轨迹精度，未证明绝对米制或直接DAP深度优劣。",
      "论文明确将回环与全局优化列为未来工作，因此按VO收录，不标为已有回环SLAM。",
      "WACV2027录用来自作者arXiv说明，最终论文集未核实，不当作已经出版或重复新条目。",
      "11月26日官方提交发布实际估计器、训练和评测代码，v1.0与Hugging Face发布DEFDVO.pth；取代11月23日仅README状态，本站未下载权重或运行。",
      "DPVO.terminate把内部世界到相机状态取逆，导出相机到世界；cx=0.75W−0.5而非图心，360DVO评分另作−90度偏航坐标修正。",
      "公开源码保留单位射线、逆径向距离及水平环绕，ATE／RPE经Sim(3)对齐；代码发布不消除单目尺度歧义，也不增加回环。"
    ]
  ]
});
  Object.assign(specifications, {
  "goldslam2026": {
    "input": {
      "frames": "按时间对齐的完整ERP RGB、米制LiDAR和IMU；不是纯RGB深度模型。",
      "projection": "外部直接输入完整360×180 ERP用于球面跟踪与高斯渲染；双鱼眼硬件不证明原始鱼眼估计器接口。",
      "intrinsics": "需要ERP单位射线几何、镜头标定、相机—IMU时空参数和LiDAR—相机外参。",
      "resolution": "主配置1024×512、10Hz，每五帧选建图关键帧、每轮最多70优化视图；嵌入式512×256 ERP／DAP。",
      "extrinsics": "需标定米制LiDAR—相机—IMU变换，未核实未标定纯RGB模式。",
      "imu": "需要，用于惯性传播和测距／视觉更新。",
      "gravity": "惯性状态包含重力。",
      "synchronization": "需时间戳和时空对齐；拼接视差与同步误差仍是限制。"
    },
    "output": {
      "primary": "输出世界系IMU估计位姿、惯性状态与增量3D高斯地图，可渲染ERP RGB和径向深度。",
      "point_map": "高斯均值／协方差及测距支持几何，未核实独立稠密点图头。",
      "normal": "未记录独立法线头。",
      "confidence": "PBU为光度更新加权，不是校准逐像素深度误差界。",
      "camera_parameters": "估计位姿与惯性状态，标定和外参需给定。",
      "depth_convention": "R=‖P相机‖是欧氏径向距离，不是光轴Z；LiDAR稀疏测量监督覆盖区，DAP经重叠区中位数比例对齐初始化盲区，盲区仍为推断。",
      "metric_status": "LiDAR测距与惯性约束支持公制。",
      "pose_output": "输出世界系IMU位姿、速度、偏置和重力，相机位姿由标定变换得到；未核实全局回环。",
      "runtime": "作者主平台i7-14700KF／64GB与RTX5090 D v2／24GB；Orin NX16GB以1倍速回放异步跟踪建图，WHOLE完成序列平均前端6.40Hz、后端0.51关键帧／秒，并非端到端10FPS。37段中4段OOM；平均PSNR19.51对主配置25.31dB，整机峰值14.82GiB，本站未运行。"
    }
  },
  "defdvo2026": {
    "input": {
      "frames": "有序完整ERP RGB视频；不输入深度、IMU或运行轨迹。",
      "projection": "特征、相关性与球面BA均处理2:1 ERP；未核实原始鱼眼或独立针孔模式。",
      "intrinsics": "公开equirect_intrinsics为fx=W／(2π)、fy=H／π、cx=0.75W−0.5、cy=0.5H−0.5，采用TartanAirV2前向方位和像素中心；360DVO评分另作−90度偏航修正，不是针孔标定。",
      "resolution": "2048×1024训练源ERP按0.5倍处理；默认每帧192个patch、0.5倍推理，360DVO由3840×1920降为1920×960。",
      "extrinsics": "无需给定外参、相机基线或已有地图。",
      "imu": "无需。",
      "gravity": "未记录实测重力输入。",
      "synchronization": "有序单路图像，原视频10FPS与模型报告的7.1FPS推理不同。"
    },
    "output": {
      "primary": "DPVO.terminate导出相机到世界轨迹，内部世界到相机patch图联合优化稀疏逆径向距离；导出顺序tx ty tz qx qy qz qw。",
      "point_map": "可由逆距离反投影稀疏patch几何，未核实独立稠密深度或点图产品。",
      "normal": "未记录表面法线输出。",
      "confidence": "学习匹配权重，不是已校准的深度置信度。",
      "camera_parameters": "估计位姿，不预测原始相机标定。",
      "depth_convention": "每个patch保存d=1/‖P‖，是全景欧氏逆径向距离，替换DPVO逆Z；水平残差按ERP宽度环绕，正逆距离不能当正相机Z。",
      "metric_status": "尺度不变／相对单目几何，训练和轨迹评测含Sim(3)对齐。",
      "pose_output": "输出相机估计轨迹，保留相似变换歧义。",
      "runtime": "作者在RTX A5000、192patch、1920×960下报告7.1FPS；全分辨率约450ms／帧，半分辨率约140ms／帧，本站未运行。"
    }
  }
});
  Object.assign(licenses, {
  "goldslam2026": {
    "code": "未核实估计器实现许可；项目演示资源不等于估计器源码。",
    "weights": "未核实GOLD-SLAM权重，DAP及其他依赖保留各自条款。"
  },
  "defdvo2026": {
    "code": "主体实现MIT；dpvo／lietorch另为BSD-3-Clause，第三方保留各自条款。",
    "weights": "官方buraks1／DEFDVO模型卡声明DEFDVO.pth为MIT，训练数据与依赖另有条款。"
  }
});
  Object.assign(environments, {
  "goldslam2026": "论文使用FAST-LIVO2式误差状态前端、DAP与球面高斯建图；主工作站和降配Jetson配置不同，未核实可安装估计器，本轮未运行。",
  "defdvo2026": "公开environment.yml固定Python3.12、torch2.10.0+cu130、torchvision0.25.0、eigen5.0.1和torch-scatter2.1.2；自定义CUDA／ERP-BA／相关性扩展需nvcc。论文H100训练120k步，本轮未安装或推理。"
});
  families["panoramic LiDAR-inertial-visual odometry and incremental Gaussian mapping"]="全景激光惯性视觉里程计与增量高斯建图";
  families["patch-based learning visual odometry with ERP seam-aware bundle adjustment"]="带ERP接缝球面BA的patch学习式里程计";
  zhRecords.any3r2026[3].push("本轮补查11月20日v2与11月23／27日README：射线角坐标同时用于旋转和绝对位置编码；Acc为Sim(3)＋ICP后最近邻重建误差，姿态AUC15／30取相对旋转与平移方向误差较大者，FIORD镜头为200度；移除论文Any3R*变体不代表新权重或新相机模式。原Figure3保持v1来源。");
  zhRecords.cosphereslam2026[3].push("本轮补查11月22日v2：作者末尾顺序改为Liang Li、Baoru Huang，并加通讯作者信息；全文差异未见算法或评测改变。官网估计器仍待发布，原Figure2保持v1来源。");
  summaries.any3r2026 = "Calibrated ray angles condition both rotary and absolute positional encodings, with solid-angle supervision, to fuse ERP, fisheye and pinhole views into relative range, points and poses. Calibration is required and global scale remains arbitrary.";
  // Reviewed weekly methods and resource changes: 2026-12-07.
  Object.assign(summaries, {
  "lop3r2026": "A training-free long-ERP pipeline preserves one rigid camera center per panorama while depth-ratio chunk alignment, per-view pose edges and panoramic loop closures refine the global trajectory. Scale remains relative; poles and code-release limits are explicit.",
  "stipple2026": "VI-SLAM keyframes, covisibility and loop corrections drive stereo-seeded Gaussian mapping with raw-fisheye exposure/vignette calibration. Known baselines and IMU constrain scale; dense-map insertion trails capture by seconds, and no ERP entry is verified."
});
  Object.assign(zhRecords, {
  "lop3r2026": [
    "有序长ERP RGB序列，用冻结几何Transformer重建短重叠窗口；不输入实测深度、IMU或运行位姿。",
    "输出相机到世界的全景估计位姿、跨块尺度对齐的逐视图深度和点云，经回环及全局SE(3)图优化后仍保留全局相似变换歧义。",
    "重叠预测深度比例只统一块间尺度；轨迹按Sim(3)对齐，绝对公制仍不可观。",
    [
      "完整ERP是主要外部输入，骨干只见透视切片不改变该入口；六个虚拟视图共心，不增加立体基线。",
      "附录C.7分别评测双鱼眼提取六透视图和同步NAVER六透视相机；多相机属性指这些实物输入，未推断一般非中心／基线感知公制模型。",
      "预测深度比例只把块统一到任意尺度；SE(3)优化和Sim(3)对齐评分不使推理成为公制。",
      "明确排除天花板和地板极区，完整ERP输入不等于每个球面像素都有有效深度。",
      "依赖冻结pi3／VGGT-Omega／DA3权重与Grounded-SAM2人体掩码；无需训练不等于无需权重或许可统一。",
      "全局图与回环块使用重访窗口，运行表是完整序列成本，未证明因果实时；下游称Hilti为GT不改变其估计参考来源。",
      "当前固定仓库树仅3个README／资源项，推理／评测代码与交互演示仍列待发布，未核实估计器许可。"
    ]
  ],
  "stipple2026": [
    "标定实物双目／多相机跟踪rig（2至N相机）与同步IMU；仅选定锚点内部估计稠密双目深度，不是输入实测RGB-D。",
    "输出相机／rig估计轨迹、回环后关键帧位姿更新和增量高斯地图，可渲染外观／深度；稠密建图不反馈到CPU跟踪器。",
    "标定实物基线与视觉惯性约束支持公制；Sim(3)／ICP对齐评分不独立证明未对齐绝对精度。",
    [
      "本轮因12月3日v2修订补录8月2日预印本，不冒充12月首次发表；旧标题为Real-Time Incremental Gaussian Splatting with Visual-Inertial Tracking，不重复arXiv身份。",
      "明确原始KB4／RT8模型及EuRoC透视／鱼眼rig评测；实物多相机不是ERP虚拟切片，未核实完整ERP外部入口。",
      "RootSLAM式VIO／mapper提供关键帧、共视、回环及在线PGBA，高斯跟随锚点修正，稠密地图不反馈到CPU跟踪器。",
      "锚点深度由Fast-FoundationStereo预测，基线／IMU约束公制；Sim(3)渲染／ATE与ICP网格评测不等于独立未对齐测量精度。",
      "主实时协议按采集节奏输入，录像结束即导出，但关键帧约4秒后才入图；额外60秒细化属于另一条件。",
      "5.7ms VIO和3.95秒入图延迟的测量边界不同，不能拼成端到端帧率。",
      "Brush训练器跨GPU厂商，不证明完整学习式双目流水线在所有非CUDA设备可用；第三方权重／后端另有条件。",
      "未核实当前可用Stipple估计器／权重／许可；检索索引的仓库端点404，旧摘要含不匹配arXiv链接，不作为当前发布或合并其他论文依据。"
    ]
  ]
});
  Object.assign(specifications, {
  "lop3r2026": {
    "input": {
      "frames": "有序长ERP RGB序列，用冻结几何Transformer重建短重叠窗口；不输入实测深度、IMU或运行位姿。",
      "projection": "主要外部入口为完整ERP，内部切为六个共心透视视图；附录C.7另评测KITTI-360双鱼眼经透视提取，以及需标定旋转的NAVER六透视相机rig。",
      "intrinsics": "已知ERP球面网格、虚拟视图内参与旋转；NAVER需标定旋转，鱼眼提取需匹配标定，并非任意镜头免标定。",
      "resolution": "六个水平90度、偏航间隔60度视图；VGGT-Omega688×384、DA3504×280、pi3518×294。每块10时刻／60图，相邻重叠5时刻；排除天花板／地板极区。",
      "extrinsics": "ERP虚拟视图共心且相对旋转固定；实物rig用标定旋转，未确立一般基线感知rig模型或由该基线恢复公制。",
      "imu": "无需。",
      "gravity": "未记录实测重力输入。",
      "synchronization": "主入口是有序单相机ERP流；NAVER附录为硬件同步多相机，回环块用两次重访附近窗口并作全局细化。"
    },
    "output": {
      "primary": "输出相机到世界的全景估计位姿、跨块尺度对齐的逐视图深度和点云，经回环及全局SE(3)图优化后仍保留全局相似变换歧义。",
      "point_map": "选定冻结骨干的深度按优化位姿反投影，不是新训练的统一点图／深度预测头。",
      "normal": "未记录独立法线头。",
      "confidence": "骨干置信度筛选尺度估计像素，不是校准物理误差界。",
      "camera_parameters": "估计位姿，虚拟几何及实物rig旋转需给定。",
      "depth_convention": "骨干逐透视视图深度用于比例和反投影；论文未确立所有骨干统一的已发布ERP range／Z导出，需核对各适配器。点云仍为任意全局尺度且排除极区。",
      "metric_status": "尺度不变／相对重建，比例对齐只统一块间尺度。",
      "pose_output": "输出相机到世界估计轨迹，单个全景节点维持共心及固定旋转，保留全局相似变换歧义。",
      "runtime": "附录C.6／表13统计选定序列完整重建、回环、尺度对齐和全局优化耗时；不是在线逐帧延迟或已验证端到端实时SLAM，本站未复现。"
    }
  },
  "stipple2026": {
    "input": {
      "frames": "标定实物双目／多相机跟踪rig（2至N相机）与同步IMU；仅选定锚点内部估计稠密双目深度，不是输入实测RGB-D。",
      "projection": "原始KB4鱼眼与RT8径向切向模型，论文评测EuRoC及鱼眼跟踪rig；未确立完整ERP／球面拼接入口。",
      "intrinsics": "需逐相机投影、畸变和图像几何；在线优化暗角与逐图曝光，不是免标定相机模型。",
      "resolution": "沿用数据集原图网格；批训练采用0.25／0.5／0.75图像金字塔，空闲细化用全分辨率，未核实统一公开API形状。",
      "extrinsics": "双目深度及VI-SLAM需已知刚性相机基线和相机—IMU外参。",
      "imu": "VIO与运动模糊估计需要。",
      "gravity": "通过视觉惯性跟踪约束，仍有初始化／可观性条件。",
      "synchronization": "需要多相机／IMU时序标定；跟踪与高斯建图异步，关键帧可能等数秒才入图。"
    },
    "output": {
      "primary": "输出相机／rig估计轨迹、回环后关键帧位姿更新和增量高斯地图，可渲染外观／深度；稠密建图不反馈到CPU跟踪器。",
      "point_map": "高斯均值／尺度表示场景，评测网格或点云是派生产品，不是独立预测头。",
      "normal": "无独立法线头；各向异性正则不等于法线预测。",
      "confidence": "共视、模糊拒绝与初始化概率指导建图，不是校准逐像素深度不确定性。",
      "camera_parameters": "跟踪器估计位姿，建图器优化逐图亮度和逐相机暗角，空间标定需给定。",
      "depth_convention": "Fast-FoundationStereo预测锚点双目深度，用于初始化及对期望渲染深度的逆深度／视差损失；论文未确立原始KB4／RT8渲染深度统一已发布的欧氏range或光轴Z导出，不能由鱼眼／损失名字推断。",
      "metric_status": "已知双目基线与视觉惯性约束支持公制；对齐评测不独立验证未对齐绝对尺度。",
      "pose_output": "输出视觉惯性相机／rig轨迹及回环／PGBA修正，公开轨迹文件的坐标系与导出格式未核实。",
      "runtime": "作者Ryzen9 9950X＋RTX5060Ti16GB，5次运行；主协议录像结束即导出，不额外优化。图5平均VIO5.7ms，但关键帧采集至入图3.95秒（等待1.70＋批处理2.25），不是毫秒端到端稠密建图，本站未运行。"
    }
  }
});
  Object.assign(licenses, {
  "lop3r2026": {
    "code": "未核实已发布LoP3R估计器及其许可，README／图片不等于推理代码。",
    "weights": "没有新训练LoP3R权重；pi3、VGGT-Omega、DA3及分割权重分别适用各自条款。"
  },
  "stipple2026": {
    "code": "Stipple实现许可未核实，依赖开源不等于整套系统已发布或获得相同许可。",
    "weights": "未核实Stipple训练权重；Fast-FoundationStereo等后端分别需要各自检查点和条款。"
  }
});
  Object.assign(environments, {
  "lop3r2026": "冻结几何Transformer、ERP投影、鲁棒尺度估计及LM／SE(3)图优化；未核实可安装推理／评测环境，本站未运行。",
  "stipple2026": "CPU视觉惯性跟踪／在线PGBA、Brush高斯训练及Fast-FoundationStereo；论文平台Ryzen9 9950X／RTX5060Ti16GB。完整可安装项目环境未核实，本轮未运行。"
});
  families["training-free long-sequence panoramic reconstruction with pose-graph optimization"]="无需训练的长序列全景重建与位姿图优化";
  families["tracker-driven visual-inertial Gaussian mapping with raw-camera photometric calibration"]="由跟踪器驱动并校准原始相机光度的视觉惯性高斯建图";
  zhRecords.okvis2x2025[3].push("12月5日官方提交f5eede2在ROS2 Subscriber中，对实时realtimePredict／realtimePredictAndPublish之前的加速度作s_a逐分量缩放，修正以g为单位传感器的实时传播；ThreadedSlam主估计器此前已处理缩放，原始观测仍送入addImuMeasurement，不是新增ERP模式，也未独立验证ATE提升。");
  // Actual AprilVINS components versus pending benchmark: 2026-12-07.
  summaries.aprilvins2026 = "Tag-assisted fisheye VIO now has public X5 capture/calibration, an offline tag-IMU optimizer and ROS1 backend source. Default exports are body poses requiring TCP conversion; offline routes and the still-unverified MILD benchmark do not establish reproduction of the causal paper configuration.";
  zhRecords.aprilvins2026 = [
  "论文输入标定鱼眼与IMU及已知尺寸标记；公开X5路线接收两路1920×1920鱼眼和IMU，由当前录制估计标记布局，不输入GT。",
  "论文body／TCP估计需标定转换；公开离线默认输出T_anchor_tag_body及标记地图，ROS1输出局部world或锚点地图下的机体位姿，TCP不是默认结果。",
  "标定IMU和已知物理标记尺寸约束公制；论文TCP误差经SE(3)对齐且依赖设备、参考与同步条件。",
  [
    "已核实真实Python联合估计／pipeline、修改的VINS-Fisheye源码与X5标定／采集工具，不只是网页；固定12月1日提交含316个树项，本轮未运行。",
    "默认python -m aprilvins是整段tag—IMU优化，不含自然特征VIO、固定时滞窗口或边缘化先验；ROS1另有这些后端组件。",
    "文档tag辅助ROS回放使用完整录制估计的固定标记地图和视觉初值，不用GT或最终离线轨迹；属于离线集成路线，不等于论文因果配置已复现。",
    "离线trajectory.tum为T_anchor_tag_body，时间是相对设备秒、平移米；需另作TCP转换，≤0.1秒采样、覆盖与收敛均不代表精度／吞吐。",
    "流水线保留最后收敛阶段，首阶段不收敛即失败；reference／baseline变量指当前录制的视觉初值，不是独立GT。",
    "公开X5标定及两小时IMU噪声报告；共享td不同于两次单镜头拟合延迟，ROS CPU的IMU权重为实测噪声100倍，须与物理标定区分。",
    "定位检测边框0.108m不同于完整打印0.180m；论文SE(3)对齐误差仍需body到TCP、时钟对齐和独立执行参考。",
    "完整86段MILD、仿真数值数据、机器人参考清单、冻结评测配置和数据许可仍未核实；公开软件／标定不等于发布独立深度／轨迹GT。"
  ]
];
  specifications.aprilvins2026 = {
  "input": {
    "frames": "论文输入标定鱼眼与IMU及已知尺寸标记；公开X5路线接收两路1920×1920鱼眼和IMU，由当前录制估计标记布局，不输入GT。",
    "projection": "公开原始未拼接双鱼眼，不是ERP；内部虚拟针孔平面用于标记PnP，不构成外部针孔估计器入口。",
    "intrinsics": "公开POLYFISHEYE标定；tagCustom48h12定位用检测边框0.108m，与完整打印图案0.180m不同。",
    "resolution": "X5参考未拼接3840×1920拆为两路1920×1920，名义图像30Hz／IMU500Hz，需检查实际速率与缺口；不代表所有基准录制模式。",
    "extrinsics": "需body_T_cam和逐设备标定；默认导出IMU机体原点，TCP需给定T_body_tcp并显式相乘。",
    "imu": "需要；公开预处理将角速度／加速度转为rad/s与m/s²。",
    "gravity": "离线联合估计重力和偏置；论文VIO路线另有初始化／可观性条件。",
    "synchronization": "相对SDK相机时钟，t_imu=t_image+td；共享td=-0.00886767s是流水线配置，不证明两镜头独立标定延迟相同。"
  },
  "output": {
    "primary": "论文body／TCP估计需标定转换；公开离线默认输出T_anchor_tag_body及标记地图，ROS1输出局部world或锚点地图下的机体位姿，TCP不是默认结果。",
    "point_map": "仅稀疏特征／标记，不是稠密深度或点图预测。",
    "normal": "无法线预测。",
    "confidence": "收敛／观测门控不等于校准逐像素不确定性或独立精度证书。",
    "camera_parameters": "公开路线由图像／IMU估计机体状态和标记几何，空间相机／TCP标定需给定。",
    "depth_convention": "稀疏几何和标记约束，不预测稠密range或光轴Z；硬件RGB-D名称不证明已发布深度GT。",
    "metric_status": "标定IMU及已知物理标记尺寸约束公制，需有效观测及匹配评测。",
    "pose_output": "导出估计机体到精化锚点标记的变换；T_anchor_tcp=T_anchor_body×T_body_tcp，不是独立真值。",
    "runtime": "Python默认整段离线优化，节点间隔≤0.1秒不是10FPS处理；ROS1默认0.25倍回放和CPU隔帧配置也不是实测吞吐。本站未构建、调用SDK、采集或运行。"
  }
};
  licenses.aprilvins2026 = {
  "code": "AprilVINS及修改ROS1后端GPL-3.0；capture/x5工具／标定MIT；AprilTag检测器BSD-2-Clause；外部Insta360 CameraSDK需供应商授权，基准数据条款另列。",
  "weights": "所述tag／VIO估计器不需学习权重；供应商SDK不是模型检查点。"
};
  environments.aprilvins2026 = "离线处理：Linux、Python3.8–3.11、CMake≥3.16及C检测器；可选ROS1后端：Ubuntu20.04／Noetic、C++14、Eigen3、OpenCV4、Ceres1.14。只有采集额外需要外部CameraSDK2.1.1.1 Linux x86_64；处理已有包不需要SDK，本站未安装／运行。";
  families["fiducial-assisted fisheye VIO"]="标记辅助鱼眼视觉惯性定位";
  window.ATLAS_I18N = { ui, summaries, zhRecords, families, licenses, environments, specifications };
})();
