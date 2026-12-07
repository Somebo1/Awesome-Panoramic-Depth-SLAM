# Panoramic Depth Atlas

**简体中文（当前）** | [English](README.en.md)

面向机器人视觉研究的文献与数据集索引，整理**全景、鱼眼和针孔相机的深度估计、视觉里程计、SLAM 及相关数据集**，另以视场和相机配置属性检索广视场与多相机资源。

**[浏览网站 →](https://somebo1.github.io/Awesome-Panoramic-Depth-SLAM/?lang=zh)** · [全景定位与建图](https://somebo1.github.io/Awesome-Panoramic-Depth-SLAM/?collection=slam&category=panoramic&lang=zh) · [数据集](https://somebo1.github.io/Awesome-Panoramic-Depth-SLAM/?collection=datasets&category=all&lang=zh) · [完整 JSON](docs/data/catalog.json) · [CSV](docs/data/catalog.csv)

最近一次增量文献检索截止：**2026-12-07**（本轮回溯覆盖 2026-11-16 起，含补漏区间；逐条证据日期单列）。当前 **129** 条记录：深度与几何 **42** 项（29 项包含全景流程，20 项有针孔输入证据）、SLAM / VO / VIO / 定位 **43** 项（19 项有明确 ERP 输入证据）、数据集 **44** 项（22 项涉及全景数据或明确的渲染、重采样协议）。分类可重叠；这是一份按研究任务组织的人工核验索引，不是性能排行榜或穷尽性综述。

## 使用方式

- 在深度估计、定位与建图、数据集三个集合间切换，按全景 / ERP、鱼眼、针孔 / 透视三类输入浏览；广视场和多相机 / 有基线立体（含仿真）作为独立辅助属性。
- 组合关键词、年份、尺度和代码发布状态筛选；地址栏保留查询，链接可以分享。
- 打开详情查看输入输出、形状与单位、几何约定、标定和 IMU 要求、源码入口、运行环境、许可及官方证据。
- 勾选最多 4 项进行比较；用本机收藏维护阅读清单。
- 将当前筛选导出为 JSON、CSV 或 BibTeX 草稿；引用前核对作者和正式出版信息。
- 数据集另有任务、真实 / 仿真合成 / 两者均含、室内 / 室外 / 两者均含、深度真值、轨迹 / 位姿真值和获取方式筛选；标注状态与来源分开显示。

网站页眉可选择中文或 English，切换整站界面、摘要及详情并记住本机选择；`?lang=en` 可以分享英语视图。方法名、论文标题和代码标识保留原始写法。本说明也可通过页首链接切换语言。

针孔类别显示为 **Pinhole / 针孔（透视）**；已有 `category=perspective` 链接继续有效，新增别名 `category=pinhole`。旧 `category=wide`、`category=multi` 链接分别迁移为全部投影下的 `fov=wide`、`rig=multi` 筛选，保留可分享查询。

## 数据集浏览

数据集卡片提供来源明确的预览图，帮助辨认场景、相机配置或标注形式；图片用于介绍资源，不表示本站重新采集数据或运行了算法。数据集原始文件以作者提供的下载入口和条款为准。

默认按阅读优先级排列，优先展示在相应研究方向中使用较成熟、评测协议较清楚的资源；筛选相机类别后仍保留这一顺序。标注包括**经典基准、常用资源、专项资源、待发布／待核实**，每项另附适用范围、排序理由和官方证据。同类资源按编辑次序展示，也可切换为按年份或名称排序。

这个顺序是按任务范围给出的编辑建议，不是按下载量或引用量计算的客观排名，也不意味着成熟的透视基准天然适合完整 ERP 输入。版本支持与原生 ERP 支持仍需分别核查。

当前 44 项覆盖全景实测与渲染基准、鱼眼视觉惯性序列和常见透视对照。部分已介绍的资源尚未开放；“已收录”不等于“数据可下载”。每条记录分别说明实际传感器、公开标注、深度或距离定义、轨迹来源、标定与同步、划分、许可及访问条件。

深度与轨迹各有独立的五状态筛选，避免把估计参考、局部覆盖与独立真值混在一起：

| 标注状态 | 含义 |
|---|---|
| 已提供 | 官方已发布实测或仿真 / 渲染标注；稀疏测距不等于稠密逐像素深度。 |
| 部分 / 有条件 | 仅覆盖部分序列、子集、时间段或静态视点，或需特定生成 / 导出协议。 |
| 估计参考 | 提供 SfM、SLAM 或地图配准等估计参考，不等同独立跟踪真值。 |
| 未提供 | 官方发布清单未提供该标注产品。 |
| 待核实 | 发布内容、覆盖或可获取性尚未确认；未知不代表没有。 |

标注来源另列**实测、仿真 / 渲染、估计、机器人运动学**，可同时包含多种来源。卡片、详情、对比和导出保留各项覆盖说明。静态扫描相机位姿不自动等于连续运动轨迹，RTK 位置不自动等于完整六自由度位姿。元数据见 [`dataset_annotations.json`](source_data/dataset_annotations.json) 与[逐项核验依据](references/dataset_annotation_sources.md)。

数据集的“相机观测、重投影、渲染、拼接”说明**图像产品来源**；渲染或拼接 ERP 文件可能已由作者直接发布，并不表示用户仍需转换。“已发布、需派生、待发布”另行标注。多相机 / 基线立体也包括 TartanAir、Deep360 等具有虚拟基线的仿真配置；同一光心的 cubemap 各面不构成这种立体配置。

阅读时尤其注意：

- **TartanAir V2** 区分原始透视 Z-depth 与定制鱼眼、ERP 的射线距离；原始论文年份不冒充 V2 的发布日期。**Hilti 2026** 收录 30 段室内楼层序列，参考轨迹来自 LiDAR-inertial 系统，公开原始序列不含 LiDAR，也不把轨迹当作稠密深度真值。见[来源核验](references/tartanair_v2_hilti2026_sources.md)。
- **MILD／AprilVINS** 现已公开X5采集／标定、离线tag—IMU及修改的ROS1后端源码。默认导出机体而非TCP，tag辅助回放用整段录制估计的地图；组件发布不等于论文因果配置复现，完整MILD基准／机器人参考和数据许可仍待核实。见[本周核验](references/weekly_20261207_sources.md)。
- **UZH RPG Multi-FoV** 提供城市与室内合成场景及透视、鱼眼、折反射模型；`.depth` 是沿射线距离。360° 折反射环形像面不等于完整 ERP，城市深度文件的覆盖限制单列说明。数据许可为 CC BY-NC-SA 3.0。见[格式与来源核验](references/rpg_fov_sources.md)。
- **360DVO Dataset** 使用 SfM 伪真值；**ODGS-SLAM Dataset** 的真实 Pro 深度为立体估计，X4 没有深度，合成子集另列；**PanoCARLA-Static** 与动态版不逐帧共享位姿。见[每周核验记录](references/weekly_20261019_sources.md)。
- **PanoAir** 的官方代码仍计划在未来数月发布；作者通过 Drive 提供的数据与标定入口尚未解包核验，不把公开入口当作已验证的完整实现、RTK 内容或六自由度真值覆盖。
- **360Loc** 的定位位姿不等于稠密深度真值；**TUM VI** 并非所有片段都有全程动作捕捉；**RobotCar** 的 VO 不是地面真值；**Holo360D** 包含优化轨迹和填洞深度；部分派生 ERP 集可能复用训练建筑。

原始记录在 `source_data/datasets_depth.json` 和 `source_data/datasets_slam.json`。逐项官方来源见[深度数据集核验](references/datasets_depth_sources.md)、[定位建图数据集核验](references/datasets_slam_sources.md)及上述补充记录。本项目整理公开元数据和获取入口，不重新分发大型数据集。

## 技术地图

| 路线 | 代表方法 |
|---|---|
| 全景基础模型与跨相机 | DAP、DepthMaster（2026）、OmniPoint、OmniRay、Any3R、UniDAC、DAC、DA²、DA360、PanDA、UniK3D、PaGeR、RePer-360 |
| 全景投影与融合 | 360MonoDepth、OmniFusion、HRDFuse、Elite360D、RPG360、ST²360D |
| 轻量全景公制深度 | EG360 |
| 全景监督与自监督 | UniFuse、PanoFormer、BiFuse++、Depth Anywhere |
| 真实多相机立体 | MODE、MCPDepth |
| 视频与多视图几何对照 | PVDepth、Video Depth Anything、Depth Anything 3、VGGT、VGGT-Ω |
| 针孔 / 透视深度与几何基线 | Depth Anything V2、UniDepthV2、Metric3Dv2、Depth Pro、MoGe-2、MoGe-3、Marigold |
| RGB-D 深度补全与精化 | LingBot-Depth（MDM） |
| ERP 输入定位与建图 | LoP3R、GOLD-SLAM、CoSphere-SLAM、DEFDVO、S²D-FVO、OpenVIO、stella_vslam、HoloRecon、OmniVLoc、360VO、360-VIO、360DVO、PatchMatch-Stereo-Panorama、Cube-Splat、PanoLoop、360ORB-SLAM、ODGS-SLAM、PanoGS-SLAM、PanoAir |
| 鱼眼、广视场与惯性 | Stipple、sqrtVINS 360（Hilti2026）、S²D-FVO、DEX、OpenVIO、OpenVINS、ORB-SLAM3、Basalt、VINS-Fusion、OKVIS2/2-X、SVO Pro、OmniSLAM、LF-VISLAM、P2U-SLAM |
| 学习式 VO 与 SLAM | DROID-SLAM、DPVO、DPV-SLAM、MASt3R-SLAM、DBA-Fusion、D3VO、CodeVIO |
| RGB-D、神经隐式与高斯地图 | SplaTAM、GO-SLAM、MonoGS、PanoSLAM |

完整标题、作者、机构、发表信息和原始来源见[网站](https://somebo1.github.io/Awesome-Panoramic-Depth-SLAM/?lang=zh)及[证据索引](references/sources.md)。

新增的 **MoGe-2（NeurIPS 2025）**将仿射点图与学习公制尺度分离；**MoGe-3（官方项目标注 NeurIPS 2026 接收）**在此基础上用稀疏三维细化保留细结构，两者公开深度字段均为相机 Z，径向距离需取点范数。**Marigold（CVPR 2024）**提供扩散式仿射不变深度基线，保留尺度和偏移歧义，不能当作公制深度或逆深度。三个条目均附真实论文方法图、完整双语规格及[来源核验](references/pinhole_20261020_sources.md)。

本轮另补录 **DepthMaster（2026，统一针孔与全景）**与 **OmniPoint**。DepthMaster 区分针孔 Z-depth 与 ERP range；论文表 1 的三个室内全景基准 AbsRel 均低于 DAP，但这不是跨协议的全面排名，公开配置还需启用米制评测并正确应用 `metric_scale`。它与 2025 年同名扩散模型是不同论文。见[DepthMaster 核验](references/depthmaster_20261020_sources.md)。

OmniPoint 论文支持针孔、鱼眼和完整 ERP，代码与权重发布仍待核实；已查原文比较的是 **DA²**，未找到直接 DAP 对比。内参／稀疏深度条件与纯图像结果分别记录，见[OmniPoint 核验](references/omnipoint_20261020_sources.md)。已有 PaGeR 条目补充了表 2 的逐项 DAP 对比：9 项中 8 项更优，Matterport3D360 的 δ₁ 为例外；保留范围、单位、无真值对齐及指定室内外尺度头的限制，见[PaGeR 评测核验](references/pager_dap_20261020_sources.md)。

360VO、360-VIO 和 360DVO 是里程计，不能据此宣称具备全局回环；PatchMatch-Stereo-Panorama 是 OpenVSLAM 的稠密化扩展；Cube-Splat 的虚拟视图共享光心与位姿，不产生物理立体基线；PanoLoop 使用整段序列的离线检索和 Sim(3) 校正，不能标为实时在线公制 SLAM。见[经典方法核验](references/slam_candidates_classics_sources.md)和[近期方法核验](references/slam_candidates_recent_sources.md)。该轮按选题要求未加入两篇 Sensors（MDPI）候选。

## 分类与证据口径

相机支持、深度定义、尺度来源、位姿输出和发布状态是独立维度。

- **针孔 / 透视（Pinhole）**：针孔透视输入；可变宽高比或估计视场角不等于鱼眼支持。ERP 内部切片为针孔图不自动证明该方法还接受独立针孔图输入。
- **鱼眼（Fisheye）**：有明确鱼眼成像模型或接口证据。单镜头广角、PAL / 折反射环形图与完整球面表示分别注明，不因名称带 omni 或硬件是双鱼眼就自动标为全景。
- **全景（Panoramic）**：作者流程明确接受完整 ERP 或球面输入。鱼眼、全向 rig、PAL 镜头、Any-view 或 Panoptic 名称不能自动得到该标签；PAL 与 rig 按实际输入分类。
- **完整全景输入支持**：已核实的接口或论文流程接受完整全景，不代表所有内部计算都直接在球面上完成；ERP 转 cubemap 或切平面的步骤单独记录。
- **广视场（Wide-FOV）**：角度范围属性，不是独立投影模型，因此移到辅助筛选；可以与针孔、鱼眼等投影交叉，须有逐项来源支持。
- **多相机 / 基线立体（Multi-camera）**：相机配置属性，覆盖实物 rig 与具有虚拟基线的仿真立体。将单张 ERP 切成共心 cubemap 或多个 tangent view 不会增加立体基线。
- **方法输入路线**：直接输入与需要外部重投影 / 切分的流程分别标注；论文能力、已发布接口和待发布能力也分开记录。数据集路线说明图像产品来源，不直接等同运行时需要的转换操作。
- **射线距离（Range）**：沿单位射线的欧氏距离，`X = range × unit_ray`；**Z-depth** 是光轴分量。完整 ERP 后半球可有负 Z，不能把正值 Z 当作全球面距离。
- **公制（Metric）**：原方法有公制来源，例如学习先验、已知基线、IMU 或深度传感器，来源写在 `scaleNote` / `metricStatus`。该标签不表示本站独立验证过绝对精度。
- **相对尺度（Relative）**：存在尺度或尺度与平移不确定性；**混合（Mixed）**：不同输入模式、权重、监督域或分支具有不同尺度条件；**未知（Unknown）**：证据不足。数据集监督尺度不外推为零样本公制保证。
- **代码已发布**：官方可见实现；**部分发布**：存在已知组件或发布限制；**待核实**：链接或源码完整性仍待审计；**未发现公开代码**：作者承诺或文档仓库不能当作完整实现。权重许可与可用性另列。
- 展示年份优先采用明确的正式发表年份，否则保留预印本或软件年份；原始记录年份、arXiv 版本与正式会议差异一并保存。软件延续项目可能引用基础论文，不代表产生了一篇同名新论文。

例如，PanoSLAM 是 **Panoptic RGB-D** 建图，不属于 ERP 类别；PanoGS-SLAM 的尺度对齐结果不证明绝对米制轨迹；UniK3D 的 distance 和 depth 分别指 range 与 Z；DAP 当前 raw 单位换算必须与 checkpoint 和有效掩码核对。各判断附原始证据，未知项保留。

DAC 与 UniDAC 可跨类别出现，因为存在经过标定的鱼眼 / 针孔到规范 ERP 的转换流程；标签旁会说明转换路线，而不宣称原始鱼眼无需预处理。MoGe 仓库当前 `infer_panorama.py` 导入的是 **v1**；不能将其全景包装流程外推为 MoGe-2 或 MoGe-3 的已验证支持。相机分类规范数据见 [`camera_taxonomy.json`](source_data/camera_taxonomy.json)，逐项依据见[相机分类索引](references/camera_taxonomy.md)与[专项核验记录](references/camera_taxonomy_audit_20261020.md)。

## 更新记录与配图来源

85 项方法均提供经过核验的论文配图；44 项数据集的预览图另行注明来源。

本轮[2026-12-07核验](references/weekly_20261207_sources.md)新增 **LoP3R** 长序列全景重建，并因12月3日v2修订补录 **Stipple** 鱼眼视觉惯性高斯建图，均附原论文方法图。**EgoDepth-Bench** 现为公开可获取：已校验6.53MB入门包和12个真实Z／掩码样例，标为估计参考并移至专项资源；未下载全量数据。**AprilVINS** 的X5标定／采集与估计器组件部分发布，MILD完整基准仍待核实；另补充 **OKVIS2-X** 实时IMU加速度缩放修复。回溯11月16日起，检查既有61个仓库、95个arXiv身份及官方数据／权重入口，保留尺度、极区、因果性、TCP和延迟限制。

此前[2026-11-30核验](references/weekly_20261130_sources.md)新增 **GOLD-SLAM、WHOLE、EgoDepth-Bench**，均附逐张核验的真实配图。GOLD-SLAM融合ERP／LiDAR／IMU，估计器待发布；WHOLE公开传感器包不含GT，论文仅端点参考。EgoDepth-Bench的相机2 Z参考来自学习式主动IR双目，完整数值入口401，保持待核实状态。**DEFDVO** 11月26日实际源码／权重已发布，并核正相机到世界导出与ERP方位约定；补查 **Any3R v2** 编码／评测定义及 **CoSphere v2** 作者信息。另更新 **Holo360D** 数据CC BY-NC4.0许可及 **Hilti 2026** 注册DOI／已分配RA-L期次，真值来源口径不变。回溯11月9日起，核查60个现有仓库、93个arXiv身份，官方Atom返回11个候选；不把旧修订当新模型。

此前[2026-11-23核验](references/weekly_20261123_sources.md)补齐11月9日以来遗漏：新增 **EG360、S²D-FVO、CoSphere-SLAM、DEFDVO、sqrtVINS 360（Hilti2026）**，并收录带真实预览的 **Spatial Foundry** 待核实数据集，完整数值下载与深度／轨迹获取仍未知，排在成熟基准之后。更新 **DEX** 11月10日深度代码／三种权重部分发布（分割仍待发布、许可声明冲突保留）、**PaGeR v3**及 **OKVIS2-X** 参数向量校验修复。官方Atom检索返回18个候选，并核查59个现有代码仓库和87个arXiv身份；相机支持、尺度对齐和实时性限制逐项保留。

2026-11-10 定向补录 **LingBot-Depth（MDM，ECCV 2026）**：针孔 RGB 加已有深度的补全／精化，输出公制 Z-depth，内参仅在派生点云时必需；代码和推荐 v0.5 权重已发布，训练实现未核实。附真实 Figure 2 与完整双语规格，并区分后续 Depth2.0 和原始补全接口。见[核验依据](references/lingbot_depth_20261110_sources.md)。本次单项补录不推进上述每周检索截止日期。

本周增量见 [2026-11-09 核验记录](references/weekly_20261109_sources.md)：补充 **PVDepth**（ICML 2026；11 月 5 日上传 arXiv，完整 ERP 视频的相对逆径向距离，已有代码与 UNet 权重）和 **OpenVIO**（10 月 30 日预印本；支持拼接 ERP 单目＋IMU，以及针孔／鱼眼单目或实体双目，无全局回环和稠密深度）。补录动态 **PanoCARLA**：126696 帧、117 段，渲染径向深度及仿真位置／偏航，获取有门控，与 Static 版分开。PaGeR 的 NeurIPS 身份进一步得到官方会议列表确认；11 月 4 日 README 修改不是新录用事件。检查了 56 个既有官方代码仓库与 84 个 arXiv 身份，保留本轮 Atom 请求超时的覆盖限制。

此前增量见 [2026-11-02 核验记录](references/weekly_20261102_sources.md)：新增 **Any3R**（已标定混合投影多视图相对重建，代码与权重已发布）、**HoloRecon**（完整 ERP 长程重建与回环，相对尺度、尚非实时），补录修订后的鱼眼适配器 **DEX**（无 ERP 支持证据，代码仍未发布）。新增已开放的 **SynPano**（5364 张 RGB 与匹配仿真位姿、无深度图，官方许可声明冲突）及待确认完整下载的 **PanoRecon**（7 个室外场景，配准估计参考）。同时更新 VGGT-Ω v2 的评测修正和 OmniRay 的项目链接；不将网页源码当模型发布。检查了 54 个现有官方代码仓库与 81 个 arXiv 身份；Atom 检索遇 429 的覆盖限制已记录。

此前增量见 [2026-10-26 核验记录](references/weekly_20261026_sources.md)：新增 10 月 22 日的 **OmniRay**（统一多投影的相对点图，非公制，代码／模型待发布）和 10 月 20 日的 **OmniVLoc**（已有公制地图上的 ERP 定位，完整模式使用 IMU，非从零 SLAM）。两项均提供真实原论文方法图和完整双语规格。更新 **Hilti 2026 v2** 的估计参考轨迹、平面图标注及厘米级差异解释限制；不将论文修订当作新数据发布。本轮还检查了 54 个官方代码仓库与 79 个既有 arXiv 身份，核查结果和限制一并存档。

上一轮文献检索见 [2026-10-19 核验记录](references/weekly_20261019_sources.md)，包括 GeoPano、AprilVINS / MILD、PanoCARLA-Static，以及补录的 360DVO 和 ODGS-SLAM 数据集。GeoPano 的点图为尺度对齐输出；AprilVINS 是鱼眼、IMU、AprilTag 配置下的有条件公制 VIO，算法与 MILD 数据仍待发布。旧遗漏的补录不称为当周新成果，未核实的新代码发布也不会标为完整实现。

方法卡片优先展示原论文方法总览，其次是 teaser 或代表性结果，可点击放大。这些图片不是本站重新运行模型得到的结果，原色予以保留；网站界面采用白底、黑字、中性灰边框和少量语义色，首页为文字介绍。

`source_data/figures_depth.json` 和 `source_data/figures_slam.json` 保存方法配图的来源与目视核验状态：PDF 截图记录页码、图号、裁剪框、图注和 PDF SHA-256；`sourceType: author-project-image` 则保存作者页面、原图 URL、原图 SHA-256 及署名，不编造 PDF 页码或指纹。逐项记录见[论文配图来源索引](references/figure_sources.md)，网页图在 `site/assets/papers/`。

完整论文及选图预览仅保存在已忽略的 `library/` 目录，论文通常按方法 ID 存于 `library/pdfs/`；受限论文的获取缺口保留。例如，360-VIO 使用作者官网的真实方法图，未将其标为已取得完整 PDF 或 PDF 截图。下载和裁剪工具为 `tools/acquire_depth_figures.py`、`tools/acquire_slam_figures.py`；增量维护不要用初始化选项覆盖已有配图清单。仓库不上传完整论文、模型权重、数据集或凭据。

## 更新数据与构建

```text
source_data/             原始结构化记录与配图来源清单
site/                    HTML / CSS / JavaScript 网站源文件
site/data/catalog.*      规范化的前端数据与导出文件
docs/                    GitHub Pages 发布目录
references/              原始来源与核验说明
tools/build_site.py      数据适配与复制发布构建
tests/                   数据检查和真实目录的 DOM 功能测试
```

1. 在 `source_data/` 新增或修订记录，附官方论文、代码或数据集链接和核查日期，保持稳定唯一 ID。方法摘要、详情和规格还需维护 `site/i18n.js` 的逐 ID 翻译；数据集的双语字段直接保存在源记录中。
2. 在 `source_data/camera_taxonomy.json` 维护有证据的投影类别、输入路线与辅助属性，在 `source_data/dataset_annotations.json` 维护数据集深度与轨迹状态、覆盖和来源；分别保留逐项证据及核查日期。在 `tools/build_site.py` 同步尺度与发布状态等映射，不通过名称或关键词猜测支持范围。新增方法应核验真实配图和来源，不用通用示意图代替。
3. 运行 `python tools/build_site.py`（Python 3.10+，仅标准库）及 `python tools/validate_data.py`，检查规范数据、来源和 `site/` 与 `docs/` 一致性。
4. 检查 JavaScript 语法并运行 `node tests/frontend.test.cjs`。DOM 测试使用 Node 24+ 和锁定的 jsdom 30.1.3，先在 `tools/test-runtime` 安装锁定依赖；浏览器布局和截图检查另外进行。
数据集配图维护在 `source_data/figures_datasets_depth.json` 与 `source_data/figures_datasets_slam.json`，阅读优先级维护在 `source_data/dataset_curation.json`。新增数据集需补齐真实预览及双语图注、出处和分级依据。

5. 提交源数据、网站源文件和生成的 `docs/`。GitHub Pages 从 `main:/docs` 发布；不要仅修改生成的目录数据。

本地预览：`python -m http.server 8766 --bind 127.0.0.1 --directory site`，打开 `http://127.0.0.1:8766/`。也可以直接打开 `site/index.html`，经典脚本方式支持 file URL。阅读网站无需 Node、npm 或模型环境；本项目没有执行所收录的深度网络、SLAM 或真实设备精度评测。

## 贡献与使用条款

欢迎提交带一手来源的纠错或新记录。请区分论文能力、实际发布接口与自己的复现结果，缺失信息标为 Unknown；不同相机、尺度对齐、分辨率和硬件的数字不直接排列为精度或速度榜。

交互形式参考 [Awesome-Ego-Robotics](https://chang-xinhai.github.io/Awesome-Ego-Robotics/)，本站界面与代码为独立实现。论文及数据集预览图用于资源介绍与评论，著作权归原作者；使用完整论文、图片、模型和数据须遵循原始来源的许可及获取条件。

[相机分类依据](references/camera_taxonomy.md) · [真值标注依据](references/dataset_annotation_sources.md) · [针孔方法补录](references/pinhole_20261020_sources.md) · [数据集排序依据](references/dataset_curation.md) · [数据集配图出处](references/dataset_figure_sources.md)
