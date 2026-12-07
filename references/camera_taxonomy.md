# Camera taxonomy / 相机分类

Incremental classification additions checked 2026-12-07; earlier per-ID review dates are preserved. Main categories describe supported input projections, not internal patches or outputs. Wide FoV and physical multi-camera rigs are independent attributes. A full ERP input can have internal cubemap processing; PAL annular images are not full ERP. Direct means no external cross-projection adapter. A rendered or stitched dataset derivative is labeled separately.

Pinhole 指针孔透视输入；Wide-FOV 不作为独立投影分类。名称、广角和内部切片均不能替代输入接口证据。保留既有 perspective enum 与旧链接，新 pinhole 链接为别名。

## Any3R

panoramic, fisheye, wide, perspective

- panoramic / direct: Complete 360x180 ERP is a released direct input through cameras.ERP() or its known unit-ray grid; no external perspective adapter is needed. 公开接口通过 cameras.ERP() 或已知单位射线网格直接接受完整 360×180 ERP，无需外部透视适配。
  - https://arxiv.org/abs/2610.36150v1
  - https://github.com/Jingong-Chen/Any3R/blob/main/docs/cameras.md
  - https://github.com/Jingong-Chen/Any3R/blob/main/any3r/model.py
- fisheye / direct: Released camera helpers accept calibrated raw fisheye models including KB4 and beyond-180-degree lenses; per-view ray calibration is required. 已发布相机工具接受 KB4 等已标定原始鱼眼及超过 180 度镜头；需要逐视图射线标定。
  - https://arxiv.org/abs/2610.36150v1
  - https://github.com/Jingong-Chen/Any3R/blob/main/docs/cameras.md
  - https://github.com/Jingong-Chen/Any3R/blob/main/any3r/model.py
- perspective / direct: Released pinhole/OpenCV camera helpers generate rays for perspective views. They can be mixed with fisheye and ERP views in one reconstruction. 公开针孔／OpenCV 工具为透视视图生成射线，可与鱼眼及 ERP 一起输入重建。
  - https://arxiv.org/abs/2610.36150v1
  - https://github.com/Jingong-Chen/Any3R/blob/main/docs/cameras.md
  - https://github.com/Jingong-Chen/Any3R/blob/main/any3r/model.py

Review scope: focused_primary_source_recheck_2026-11-02

## DA²

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://raw.githubusercontent.com/EnVision-Research/DA-2/main/infer.py
  - https://openreview.net/pdf?id=323ximYcsk
  - https://arxiv.org/abs/2509.26618

Review scope: carried_forward_from_existing_source_review

## DEX (Distortion Extenders)

fisheye, wide

- fisheye / direct: Raw-fisheye monocular-depth training/evaluation and adapter checkpoints are released. No complete ERP interface verified; calibration is needed for teacher/evaluation conversions, not the described raw-image prediction. 已发布原始鱼眼单目深度训练／评测及适配权重；未核实完整ERP接口。教师／评测几何转换需要标定，所述原始图像预测不要求输入标定。
  - https://arxiv.org/abs/2608.27860v2
  - https://arxiv.org/html/2608.27860v2
  - https://github.com/Suchisrit/DEX
  - https://github.com/Suchisrit/DEX/blob/dae031b9e9a9ee4c32a9bd6737caac8491d90081/model.py
  - https://github.com/Suchisrit/DEX/blob/dae031b9e9a9ee4c32a9bd6737caac8491d90081/utils/depth_evaluate.py
  - https://huggingface.co/Rit888/DEX

Review scope: focused_released_MDE_source_recheck_2026-11-23

## Depth Any Panoramas

panoramic

- panoramic / direct: Documented panoramic depth model; raw fisheye requires a separate calibrated conversion and is not tagged as native input. 已记录的全景深度模型；原始鱼眼需外部标定转换，不标成原生输入。
  - https://insta360-research-team.github.io/DAP_website/

Review scope: focused_primary_source_recheck_2026-10-20

## DepthMaster (2026)

perspective, panoramic

- perspective / direct: The public infer() accepts a pinhole RGB image, recovers or accepts fov_x, and returns metric Z-depth and camera-space points. 公开 infer() 接收针孔 RGB，恢复或接收 fov_x，输出公制 Z 深度与相机坐标点图。
  - https://github.com/PolyU-VCLab/DepthMaster/blob/main/depthmaster/model/model.py
  - https://github.com/PolyU-VCLab/DepthMaster
- panoramic / direct: The official pipeline accepts complete ERP and internally uses six overlapping 95-degree cubemap views; metric-scaled point norms are fused into ERP radial range. These are virtual views, not a physical multi-camera rig. 官方流程接收完整 ERP，内部使用六个重叠 95° cubemap 透视面；点图应用公制尺度后取范数，融合为 ERP 径向距离。这些是虚拟视图，不是真实多相机设备。
  - https://github.com/PolyU-VCLab/DepthMaster/blob/main/eval_panorama/eval.py
  - https://github.com/PolyU-VCLab/DepthMaster
  - https://arxiv.org/abs/2606.12368

Review scope: focused_primary_source_recheck_2026-10-20

## EG360

panoramic

- panoramic / direct: Direct full-ERP student input. Cubemap teacher supervision during training does not establish a raw-fisheye or standalone pinhole student interface. 学生模型直接接受完整 ERP；训练中的 cubemap 教师不证明学生支持原始鱼眼或独立针孔输入。
  - https://arxiv.org/abs/2611.16793v1
  - https://arxiv.org/html/2611.16793v1

Review scope: focused_primary_source_review_2026-11-23

## GeoPano

panoramic

- panoramic / direct: The external input is ERP; cubemap/tangent/icosahedron views are internally derived, not separately supported physical pinhole/fisheye inputs. 外部输入为 ERP；cubemap、切平面或二十面体视图是内部派生表示，不是额外支持的真实针孔/鱼眼输入。
  - https://arxiv.org/abs/2610.21297
  - https://arxiv.org/html/2610.21297v1
  - https://arxiv.org/pdf/2610.21297

Review scope: carried_forward_from_existing_source_review

## LingBot-Depth

perspective

- perspective / direct: Released inference accepts aligned pinhole RGB plus observed depth; K is optional for depth and required for derived points. Raw fisheye/full ERP support is unverified. Sensor stereo hardware is not a multi-view model input. 公开推理接受对齐的针孔 RGB 与已有深度；预测深度可不传 K，派生点云需要 K。原始鱼眼／完整 ERP 支持未核实；传感器内部立体硬件不等于模型多视图输入。
  - https://github.com/Robbyant/lingbot-depth/blob/f3a237e434ae987bc38281476d6cfb5df3e4d739/mdm/model/v2.py
  - https://github.com/Robbyant/lingbot-depth/blob/f3a237e434ae987bc38281476d6cfb5df3e4d739/mdm/utils/geo.py
  - https://github.com/Robbyant/lingbot-depth/blob/f3a237e434ae987bc38281476d6cfb5df3e4d739/README.md

Review scope: focused_primary_source_review_2026-11-10

## MCPDepth

panoramic, multi

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://arxiv.org/abs/2408.01653
  - https://github.com/Qjizhi/MCPDepth
  - https://github.com/Qjizhi/MCPDepth/tree/main/pretrained_model

Review scope: carried_forward_from_existing_source_review

## MoGe-3

perspective

- perspective / direct: Single pinhole RGB input. No verified raw fisheye or full-ERP entrance for this model version. 单张针孔 RGB 输入；未核实此模型版本的原始鱼眼或完整 ERP 入口。
  - https://qft-333.github.io/moge3page/
  - https://github.com/microsoft/MoGe

Review scope: focused_primary_source_recheck_2026-10-20

## OmniPoint

panoramic, fisheye, wide, perspective

- panoramic / direct: Complete ERP input is documented and evaluated on Stanford2D3D-S/PanoSUNCG. Bidirectional virtual-view augmentation is training, not a requirement to stitch separate inference patches. 论文明确包含完整 ERP，并在 Stanford2D3D-S／PanoSUNCG 上评测。双向虚拟视图增强属于训练，不等于必须分块推理再拼接。
  - https://botaoye.github.io/omnipoint/assets/OmniPoint_ECCV2026_paper.pdf
  - https://botaoye.github.io/omnipoint/
- fisheye / direct: Raw fisheye is explicitly evaluated on KITTI-360 using predicted rays and radial distance, rather than being inferred from an any-camera name. 论文明确在 KITTI-360 评测原始鱼眼，以预测射线和径向距离恢复几何，不是由 any-camera 名称推断。
  - https://botaoye.github.io/omnipoint/assets/OmniPoint_ECCV2026_paper.pdf
  - https://botaoye.github.io/omnipoint/
- perspective / direct: Pinhole RGB is an explicit paper-documented input; intrinsics are optional. Public inference code/checkpoints remain unverified. 论文明确包含针孔 RGB 输入，内参可选；公开推理代码和权重尚未核实。
  - https://botaoye.github.io/omnipoint/assets/OmniPoint_ECCV2026_paper.pdf
  - https://botaoye.github.io/omnipoint/

Review scope: focused_primary_source_recheck_2026-10-20

## OmniRay

panoramic, fisheye, wide, perspective

- panoramic / direct: Complete ERP observations are explicitly evaluated; internal ray estimation is not an external pinhole adapter. Code is still TBD. 论文明确评测完整 ERP；内部射线预测不是外部针孔适配器。代码仍待发布。
  - https://arxiv.org/abs/2610.31645v1
  - https://arxiv.org/html/2610.31645v1
  - https://nam1410.github.io/omniray/
- fisheye / direct: Fisheye and a withheld GoPro configuration are explicitly evaluated; camera support is paper-documented, not a released API. 论文明确评测鱼眼及留出的 GoPro 配置；属于论文能力，公开 API 尚待发布。
  - https://arxiv.org/abs/2610.31645v1
  - https://arxiv.org/html/2610.31645v1
  - https://nam1410.github.io/omniray/
- perspective / direct: Pinhole images are a documented direct input. The model predicts rays and up-to-scale radial distance without supplied intrinsics. 针孔图像是明确的直接输入；模型无需给定内参，预测射线和相对径向距离。
  - https://arxiv.org/abs/2610.31645v1
  - https://arxiv.org/html/2610.31645v1
  - https://nam1410.github.io/omniray/

Review scope: focused_primary_source_recheck_2026-10-26

## PVDepth

panoramic

- panoramic / direct: The released inference entry accepts full ERP RGB. Internal co-centered cubemap temporal features are components, not an external adapter or proof of standalone pinhole/raw-fisheye input. 已发布推理入口直接接受完整 ERP RGB。内部共心 cubemap 时序特征只是组件，不是外部适配器，也不证明独立针孔／原始鱼眼输入。
  - https://arxiv.org/abs/2611.07873v1
  - https://github.com/ChuanxinSong/PVDepth/blob/main/infer_any_v2.py
  - https://huggingface.co/Soon122/PVDepth

Review scope: focused_primary_source_recheck_2026-11-09

## PaGeR

panoramic, perspective

- panoramic / direct: ERP is the released panorama inference entrance; the six cube faces are internal shared-center views. 已发布全景推理以 ERP 为入口；六个立方体面为内部共心视图。
  - https://pager360.github.io/
  - https://github.com/prs-eth/PaGeR
- perspective / direct: The paper explicitly includes perspective-image geometry prediction; the current public CLI is centered on ERP panoramas. 论文明示同时预测透视图像几何；当前公开命令行主要面向 ERP 全景。
  - https://pager360.github.io/
  - https://github.com/prs-eth/PaGeR

Review scope: focused_primary_source_recheck_2026-10-20

## RePer-360

panoramic

- panoramic / direct: The external input is ERP; cubemap/tangent/icosahedron views are internally derived, not separately supported physical pinhole/fisheye inputs. 外部输入为 ERP；cubemap、切平面或二十面体视图是内部派生表示，不是额外支持的真实针孔/鱼眼输入。
  - https://arxiv.org/abs/2603.05999
  - https://github.com/munimo/RePer360
  - https://huggingface.co/ZSBD/RePer-360

Review scope: carried_forward_from_existing_source_review

## UniDAC

panoramic, fisheye, wide, perspective

- panoramic / direct: Accepts ERP panoramas in its canonical ERP representation. 以规范 ERP 表示接收 ERP 全景。
  - https://girish1511.github.io/UniDAC/
- fisheye / reprojected: The calibrated input is mapped to ERP before prediction; an ERP model entrance does not mean uncalibrated raw-lens support. 标定输入先映射至 ERP 再预测；ERP 模型入口不意味着免标定处理原始镜头图像。
  - https://girish1511.github.io/UniDAC/
- perspective / reprojected: The calibrated input is mapped to ERP before prediction; an ERP model entrance does not mean uncalibrated raw-lens support. 标定输入先映射至 ERP 再预测；ERP 模型入口不意味着免标定处理原始镜头图像。
  - https://girish1511.github.io/UniDAC/

Review scope: focused_primary_source_recheck_2026-10-20

## VGGT-Ω

perspective

- perspective / direct: Documented pinhole/perspective inference; an any-view/universal name or trying a 360 image does not validate native fisheye/ERP support. 已记录针孔/透视推理；any-view、universal 名称或尝试输入360图不构成原生鱼眼/ERP支持证据。
  - https://raw.githubusercontent.com/facebookresearch/vggt-omega/main/README.md
  - https://arxiv.org/abs/2605.15195
  - https://vggt-omega.github.io/

Review scope: carried_forward_from_existing_source_review

## Depth Any Camera

panoramic, fisheye, wide, perspective

- panoramic / direct: Accepts ERP panoramas in its canonical ERP representation. 以规范 ERP 表示接收 ERP 全景。
  - https://yuliangguo.github.io/depth-any-camera/
- fisheye / reprojected: The calibrated input is mapped to ERP before prediction; an ERP model entrance does not mean uncalibrated raw-lens support. 标定输入先映射至 ERP 再预测；ERP 模型入口不意味着免标定处理原始镜头图像。
  - https://yuliangguo.github.io/depth-any-camera/
- perspective / reprojected: The calibrated input is mapped to ERP before prediction; an ERP model entrance does not mean uncalibrated raw-lens support. 标定输入先映射至 ERP 再预测；ERP 模型入口不意味着免标定处理原始镜头图像。
  - https://yuliangguo.github.io/depth-any-camera/

Review scope: focused_primary_source_recheck_2026-10-20

## Depth Anything 3

perspective

- perspective / direct: Documented pinhole/perspective inference; an any-view/universal name or trying a 360 image does not validate native fisheye/ERP support. 已记录针孔/透视推理；any-view、universal 名称或尝试输入360图不构成原生鱼眼/ERP支持证据。
  - https://raw.githubusercontent.com/ByteDance-Seed/Depth-Anything-3/main/src/depth_anything_3/specs.py
  - https://raw.githubusercontent.com/ByteDance-Seed/Depth-Anything-3/main/src/depth_anything_3/utils/alignment.py
  - https://arxiv.org/abs/2511.10647

Review scope: carried_forward_from_existing_source_review

## Depth Anything in 360°

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://raw.githubusercontent.com/antigravity-tech/DA360/main/test.py
  - https://arxiv.org/abs/2512.22819
  - https://antigravity-tech.github.io/DA360/

Review scope: carried_forward_from_existing_source_review

## Depth Pro

perspective

- perspective / direct: Documented pinhole/perspective inference; an any-view/universal name or trying a 360 image does not validate native fisheye/ERP support. 已记录针孔/透视推理；any-view、universal 名称或尝试输入360图不构成原生鱼眼/ERP支持证据。
  - https://openreview.net/pdf?id=aueXfY0Clv
  - https://github.com/apple-aiml-research/ml-depth-pro/blob/main/LICENSE
  - https://raw.githubusercontent.com/apple-aiml-research/ml-depth-pro/main/src/depth_pro/depth_pro.py (infer1536 square, canonical inverse-depth times W/f then reciprocal)

Review scope: carried_forward_from_existing_source_review

## DreamCube

panoramic

- panoramic / direct: The surveyed depth-estimation application synchronizes panorama cubemap faces. A perspective RGB-D condition belongs to its panorama-generation task, not a separate pinhole depth-estimation interface. 此处调研的深度估计应用同步全景 cubemap 各面；透视 RGB-D 条件属于全景生成任务，不是独立针孔深度估计入口。
  - https://yukun-huang.github.io/DreamCube/
  - https://github.com/Yukun-Huang/DreamCube

Review scope: focused_primary_source_recheck_2026-10-20

## MoGe-2

perspective

- perspective / direct: Single pinhole RGB input. No verified raw fisheye or full-ERP entrance for this model version. 单张针孔 RGB 输入；未核实此模型版本的原始鱼眼或完整 ERP 入口。
  - https://wangrc.site/MoGe2Page/
  - https://github.com/microsoft/MoGe

Review scope: focused_primary_source_recheck_2026-10-20

## PanDA

panoramic

- panoramic / direct: Documented panoramic depth model; raw fisheye requires a separate calibrated conversion and is not tagged as native input. 已记录的全景深度模型；原始鱼眼需外部标定转换，不标成原生输入。
  - https://caozidong.github.io/PanDA_Depth/

Review scope: focused_primary_source_recheck_2026-10-20

## RPG360

panoramic

- panoramic / direct: The external input is ERP; cubemap/tangent/icosahedron views are internally derived, not separately supported physical pinhole/fisheye inputs. 外部输入为 ERP；cubemap、切平面或二十面体视图是内部派生表示，不是额外支持的真实针孔/鱼眼输入。
  - https://arxiv.org/html/2509.23991
  - https://github.com/jdk9405/RPG360
  - https://papers.nips.cc/paper_files/paper/2025/file/fb1ea28c42fcd32bd49e68769b26028f-Paper-Conference.pdf

Review scope: carried_forward_from_existing_source_review

## ST²360D

panoramic

- panoramic / direct: The external input is ERP; cubemap/tangent/icosahedron views are internally derived, not separately supported physical pinhole/fisheye inputs. 外部输入为 ERP；cubemap、切平面或二十面体视图是内部派生表示，不是额外支持的真实针孔/鱼眼输入。
  - https://caozidong.github.io/ST2360D_Depth/
  - https://openreview.net/pdf?id=d0bm4upnQ8
  - https://haoai-1997.github.io/

Review scope: carried_forward_from_existing_source_review

## UniDepthV2

perspective

- perspective / direct: Documented pinhole/perspective inference; an any-view/universal name or trying a 360 image does not validate native fisheye/ERP support. 已记录针孔/透视推理；any-view、universal 名称或尝试输入360图不构成原生鱼眼/ERP支持证据。
  - https://raw.githubusercontent.com/lpiccinelli-eth/UniDepth/main/unidepth/models/unidepthv2/unidepthv2.py
  - https://arxiv.org/abs/2502.20110
  - https://github.com/lpiccinelli-eth/UniDepth#unidepthv2

Review scope: carried_forward_from_existing_source_review

## UniK3D

panoramic, fisheye, wide, perspective

- panoramic / direct: Direct image inference predicts a camera-independent ray representation and metric points; explicit fisheye, panoramic and pinhole evaluation supports the overlap. 直接从图像预测通用射线表示与公制点；论文明确评测鱼眼、全景与针孔，故允许多类别重叠。
  - https://lpiccinelli-eth.github.io/pub/unik3d/
  - https://github.com/lpiccinelli-eth/UniK3D
- fisheye / direct: Direct image inference predicts a camera-independent ray representation and metric points; explicit fisheye, panoramic and pinhole evaluation supports the overlap. 直接从图像预测通用射线表示与公制点；论文明确评测鱼眼、全景与针孔，故允许多类别重叠。
  - https://lpiccinelli-eth.github.io/pub/unik3d/
  - https://github.com/lpiccinelli-eth/UniK3D
- perspective / direct: Direct image inference predicts a camera-independent ray representation and metric points; explicit fisheye, panoramic and pinhole evaluation supports the overlap. 直接从图像预测通用射线表示与公制点；论文明确评测鱼眼、全景与针孔，故允许多类别重叠。
  - https://lpiccinelli-eth.github.io/pub/unik3d/
  - https://github.com/lpiccinelli-eth/UniK3D

Review scope: focused_primary_source_recheck_2026-10-20

## VGGT

perspective

- perspective / direct: Documented pinhole/perspective inference; an any-view/universal name or trying a 360 image does not validate native fisheye/ERP support. 已记录针孔/透视推理；any-view、universal 名称或尝试输入360图不构成原生鱼眼/ERP支持证据。
  - https://raw.githubusercontent.com/facebookresearch/vggt/main/vggt/models/vggt.py
  - https://raw.githubusercontent.com/facebookresearch/vggt/main/LICENSE.txt
  - https://arxiv.org/abs/2503.11651

Review scope: carried_forward_from_existing_source_review

## Video Depth Anything

perspective

- perspective / direct: Documented pinhole/perspective inference; an any-view/universal name or trying a 360 image does not validate native fisheye/ERP support. 已记录针孔/透视推理；any-view、universal 名称或尝试输入360图不构成原生鱼眼/ERP支持证据。
  - https://raw.githubusercontent.com/DepthAnything/Video-Depth-Anything/main/README.md
  - https://arxiv.org/abs/2501.12375
  - https://videodepthanything.github.io/

Review scope: carried_forward_from_existing_source_review

## Depth Anything V2

perspective

- perspective / direct: Documented pinhole/perspective inference; an any-view/universal name or trying a 360 image does not validate native fisheye/ERP support. 已记录针孔/透视推理；any-view、universal 名称或尝试输入360图不构成原生鱼眼/ERP支持证据。
  - https://github.com/DepthAnything/Depth-Anything-V2/blob/main/depth_anything_v2/dpt.py
  - https://arxiv.org/abs/2406.09414
  - https://depth-anything-v2.github.io/

Review scope: carried_forward_from_existing_source_review

## Depth Anywhere

panoramic

- panoramic / direct: The external input is ERP; cubemap/tangent/icosahedron views are internally derived, not separately supported physical pinhole/fisheye inputs. 外部输入为 ERP；cubemap、切平面或二十面体视图是内部派生表示，不是额外支持的真实针孔/鱼眼输入。
  - https://arxiv.org/abs/2406.12849
  - https://albert100121.github.io/Depth-Anywhere/
  - https://github.com/albert100121/Depth-Anywhere

Review scope: carried_forward_from_existing_source_review

## Elite360D

panoramic

- panoramic / direct: The external input is ERP; cubemap/tangent/icosahedron views are internally derived, not separately supported physical pinhole/fisheye inputs. 外部输入为 ERP；cubemap、切平面或二十面体视图是内部派生表示，不是额外支持的真实针孔/鱼眼输入。
  - https://arxiv.org/abs/2403.16376
  - https://github.com/haoai-1997/Elite360D
  - https://github.com/haoai-1997/Elite360D/tree/main/checkpoints

Review scope: carried_forward_from_existing_source_review

## Marigold

perspective

- perspective / direct: Single pinhole RGB input. No verified raw fisheye or full-ERP entrance for this model version. 单张针孔 RGB 输入；未核实此模型版本的原始鱼眼或完整 ERP 入口。
  - https://marigoldmonodepth.github.io/
  - https://github.com/prs-eth/Marigold

Review scope: focused_primary_source_recheck_2026-10-20

## Metric3Dv2

perspective

- perspective / direct: Documented pinhole/perspective inference; an any-view/universal name or trying a 360 image does not validate native fisheye/ERP support. 已记录针孔/透视推理；any-view、universal 名称或尝试输入360图不构成原生鱼眼/ERP支持证据。
  - https://raw.githubusercontent.com/YvanYin/Metric3D/main/LICENSE
  - https://arxiv.org/html/2404.15506v1 (Method III and Applications IV-B inspected)
  - https://arxiv.org/abs/2404.15506

Review scope: carried_forward_from_existing_source_review

## BiFuse++

panoramic

- panoramic / direct: The external input is ERP; cubemap/tangent/icosahedron views are internally derived, not separately supported physical pinhole/fisheye inputs. 外部输入为 ERP；cubemap、切平面或二十面体视图是内部派生表示，不是额外支持的真实针孔/鱼眼输入。
  - https://arxiv.org/pdf/2209.02952 (paper Fig1 confirms 3-frame PoseNet during training)
  - https://arxiv.org/abs/2209.02952
  - https://github.com/fuenwang/BiFusev2

Review scope: carried_forward_from_existing_source_review

## HRDFuse

panoramic

- panoramic / direct: The external input is ERP; cubemap/tangent/icosahedron views are internally derived, not separately supported physical pinhole/fisheye inputs. 外部输入为 ERP；cubemap、切平面或二十面体视图是内部派生表示，不是额外支持的真实针孔/鱼眼输入。
  - https://arxiv.org/abs/2303.11616
  - https://openaccess.thecvf.com/content/CVPR2023/papers/Ai_HRDFuse_Monocular_360deg_Depth_Estimation_by_Collaboratively_Learning_Holistic-With-Regional_Depth_CVPR_2023_paper.pdf
  - https://github.com/haoai-1997/HRDFuse

Review scope: carried_forward_from_existing_source_review

## 360MonoDepth

panoramic

- panoramic / direct: The external input is ERP; cubemap/tangent/icosahedron views are internally derived, not separately supported physical pinhole/fisheye inputs. 外部输入为 ERP；cubemap、切平面或二十面体视图是内部派生表示，不是额外支持的真实针孔/鱼眼输入。
  - https://arxiv.org/html/2111.15669
  - https://github.com/manurare/360monodepth
  - https://raw.githubusercontent.com/manurare/360monodepth/main/code/python/src/main.py

Review scope: carried_forward_from_existing_source_review

## MODE

panoramic, multi

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://www.ecva.net/papers/eccv_2022/papers_ECCV/papers/136930192.pdf
  - https://github.com/nju-ee/MODE-2022
  - https://raw.githubusercontent.com/nju-ee/MODE-2022/main/README.md

Review scope: carried_forward_from_existing_source_review

## OmniFusion

panoramic

- panoramic / direct: The external input is ERP; cubemap/tangent/icosahedron views are internally derived, not separately supported physical pinhole/fisheye inputs. 外部输入为 ERP；cubemap、切平面或二十面体视图是内部派生表示，不是额外支持的真实针孔/鱼眼输入。
  - https://arxiv.org/abs/2203.00838
  - https://openaccess.thecvf.com/content/CVPR2022/papers/Li_OmniFusion_360_Monocular_Depth_Estimation_via_Geometry-Aware_Fusion_CVPR_2022_paper.pdf
  - https://github.com/yuliangguo/OmniFusion

Review scope: carried_forward_from_existing_source_review

## PanoFormer

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://arxiv.org/abs/2203.09283
  - https://github.com/zhijieshen-bjtu/PanoFormer

Review scope: carried_forward_from_existing_source_review

## UniFuse

panoramic

- panoramic / direct: The external input is ERP; cubemap/tangent/icosahedron views are internally derived, not separately supported physical pinhole/fisheye inputs. 外部输入为 ERP；cubemap、切平面或二十面体视图是内部派生表示，不是额外支持的真实针孔/鱼眼输入。
  - https://arxiv.org/pdf/2102.03550
  - https://raw.githubusercontent.com/alibaba/UniFuse-Unidirectional-Fusion/main/LICENSE
  - https://arxiv.org/abs/2102.03550

Review scope: carried_forward_from_existing_source_review

## 360DVO

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://chris1004336379.github.io/360DVO-homepage/
  - https://arxiv.org/html/2601.02309v1
  - https://arxiv.org/pdf/2601.02309

Review scope: carried_forward_from_existing_source_review

## 360DVO Dataset

panoramic, perspective

- panoramic / direct: Released videos are standardized full-sphere ERP RGB. 发布视频为标准化整球ERP RGB。
  - https://huggingface.co/datasets/chris1004336379/360DVO
  - https://huggingface.co/api/datasets/chris1004336379/360DVO
  - https://arxiv.org/html/2601.02309v1
- perspective / reprojected: The paper evaluates 90-degree virtual perspective reprojections, not additional physical camera streams. 论文评测90度虚拟透视重投影，并非额外物理相机流。
  - https://huggingface.co/datasets/chris1004336379/360DVO
  - https://huggingface.co/api/datasets/chris1004336379/360DVO
  - https://arxiv.org/html/2601.02309v1

Review scope: carried_forward_from_existing_source_review

## AprilVINS

fisheye, multi

- fisheye / direct: Published X5 routes take two calibrated native fisheyes and IMU. Whole-recording/offline tag-assisted replay differs from the paper causal mapping; no complete ERP or external pinhole entry. 公开X5入口为两路标定原始鱼眼与IMU；整段离线／tag辅助回放区别于论文因果建图，无完整ERP或外部针孔入口。
  - https://arxiv.org/abs/2610.09857
  - https://arxiv.org/html/2610.09857v1
  - https://arxiv.org/pdf/2610.09857
  - https://github.com/Zjj587/MILD-AprilVINS/blob/464ed079588890385e6a0ff6f0ff3fd610f90b52/README.md
  - https://github.com/Zjj587/MILD-AprilVINS/blob/464ed079588890385e6a0ff6f0ff3fd610f90b52/ros1/README.md

Review scope: actual_public_X5_dual_fisheye_input_routes_partial_paper_scope_2026-12-07

## CoSphere-SLAM

panoramic, multi

- panoramic / direct: Full ERP is the external input; each frame is internally resampled into six co-centered90-degree cube faces. No raw-fisheye or standalone pinhole estimator entry was verified. 外部直接输入完整ERP，内部重采样为六个共心90度cubemap面；未核实原始鱼眼或独立针孔入口。
  - https://arxiv.org/abs/2611.22235v1
  - https://arxiv.org/html/2611.22235v1

Review scope: focused_primary_source_review_2026-11-23

## Cube-Splat

panoramic, wide

- panoramic / direct: Official ERP configurations consume panoramas and internally produce four shared-center virtual pinhole views. The separate PAL route is annular. 官方ERP配置接收全景，内部生成四个共心虚拟针孔视图；另有环形PAL路线。
  - https://github.com/guoxf304/CubeSplat

Review scope: focused_primary_source_recheck_2026-10-20

## DEFDVO

panoramic

- panoramic / direct: Direct2:1 ERP throughout learned features, correlation and spherical BA; no independent raw-fisheye or pinhole mode verified. 特征、相关性与球面BA均处理2:1 ERP；未核实原始鱼眼或独立针孔模式。
  - https://arxiv.org/abs/2611.19095v1
  - https://arxiv.org/html/2611.19095v1
  - https://github.com/BurakSevsay/DEFDVO/blob/main/dpvo/projective_ops.py
  - https://github.com/BurakSevsay/DEFDVO/blob/main/dpvo/data_readers/tartan.py

Review scope: released_ERP_source_and_frame_conventions_review_2026-11-30

## EgoDepth-Bench

fisheye, wide, multi

- fisheye / direct: Six native double-sphere fisheye RGB views and physical rig transforms are in the public release;12 numeric training anchors/calibration inspected. Wide diagonal FoV does not imply ERP. 公开发布含六路原始双球鱼眼RGB和实物rig变换；已检查12数值训练锚点及标定，宽对角视场不等于ERP。
  - https://arxiv.org/abs/2611.30734v1
  - https://github.com/Chris004869/EgoDepth-Bench/blob/main/docs/DATA.md
  - https://huggingface.co/datasets/genrobot2025/EgoDepth-Bench/blob/71f67b86653d6c2923ba331f771ac365667f2095/metadata/calibrations.json

Review scope: actual_public_inventory_calibration_and12_numeric_samples_review_2026-12-07

## GOLD-SLAM

panoramic

- panoramic / direct: Direct full360x180 ERP for spherical tracking and Gaussian rendering. Dual-fisheye capture hardware does not establish a raw-fisheye estimator interface. 外部直接输入完整360×180 ERP用于球面跟踪与高斯渲染；双鱼眼硬件不证明原始鱼眼估计器接口。
  - https://arxiv.org/abs/2611.32335v2
  - https://insailab.org/gold-slam
  - https://github.com/InSAI-Lab/GOLD-SLAM

Review scope: focused_primary_source_review_2026-11-30

## Hilti–Trimble–Oxford 2026 · Indoor

fisheye, wide, multi, panoramic

- fisheye / direct: Raw front/back fisheye streams are released; use the supplied EUCM or fitted equidistant calibration. 发布原始前后鱼眼流；使用配套EUCM或拟合等距标定。
  - https://huggingface.co/datasets/Hilti-Research/hilti-trimble-slam-challenge-2026
  - https://github.com/Hilti-Research/hilti-trimble-slam-challenge-2026/blob/main/docs/dataset.md
  - https://github.com/Hilti-Research/hilti-trimble-slam-challenge-2026/blob/main/docs/sensors.md
- panoramic / stitched: Only raw fisheyes are downloaded. The official stitching tool derives ERP, using a large-sphere assumption with parallax limitations. 下载内容为原始鱼眼；官方拼接工具生成ERP，采用大球面假设并受视差限制。
  - https://huggingface.co/datasets/Hilti-Research/hilti-trimble-slam-challenge-2026
  - https://github.com/Hilti-Research/hilti-trimble-slam-challenge-2026/blob/main/docs/dataset.md
  - https://github.com/Hilti-Research/hilti-trimble-slam-challenge-2026/blob/main/docs/sensors.md

Review scope: carried_forward_from_existing_source_review

## Holo360D

panoramic

- panoramic / direct: Released RGB archives contain panoramas; raw fisheye lens streams are not inferred from capture-camera hardware. 发布RGB压缩包包含全景；不依据采集相机硬件推断原始鱼眼流。
  - https://github.com/Jou719/Holo360D
  - https://arxiv.org/html/2604.22482v2
  - https://huggingface.co/datasets/ouou123/Holo360D

Review scope: carried_forward_from_existing_source_review

## HoloRecon

panoramic

- panoramic / direct: Sections 3 and B.1 explicitly take full ERP frames. Internal co-centered calibrated perspective views are components, not standalone pinhole/fisheye inputs or physical stereo. 第 3 节与 B.1 明确输入完整 ERP；内部共心校准透视视图是处理组件，不构成独立针孔／鱼眼入口或物理立体。
  - https://arxiv.org/abs/2610.36876v1
  - https://arxiv.org/html/2610.36876v1
  - https://arxiv.org/pdf/2610.36876v1

Review scope: focused_primary_source_recheck_2026-11-02

## LoP3R

panoramic, fisheye, perspective, wide, multi

- panoramic / direct: Main complete ERP entry; perspective crops are internal, with polar depth excluded. 主要入口为完整ERP，透视切片在内部生成，深度排除极区。
  - https://arxiv.org/abs/2612.04356v1
  - https://cvlab-kaist.github.io/LoP3R/
- fisheye / reprojected: AppendixC.7 evaluates two KITTI-360 fisheyes through six perspective views; no standalone raw-fisheye backbone or released loader verified. 附录C.7将KITTI-360双鱼眼提为六透视图评测，未核实独立原始鱼眼骨干或已发布加载器。
  - https://arxiv.org/abs/2612.04356v1
- perspective / direct: AppendixC.7 explicitly evaluates a synchronized six-perspective-camera NAVER rig with calibrated rotations. 附录C.7明确评测需标定旋转的同步NAVER六透视相机rig。
  - https://arxiv.org/abs/2612.04356v1

Review scope: focused_primary_paper_and_visible_release_review_2026-12-07

## MILD / MILD-Sim

fisheye, wide, multi

- fisheye / direct: X5 calibration/software is released, but complete real/sim benchmark image archives remain unconfirmed. Fisheye benchmark availability is still announced, not an ERP release. X5标定／软件已发布，但完整真实／仿真基准图像包仍未核实；鱼眼基准可获取性仍为已宣布，不是ERP发布。
  - https://mild-web.github.io/
  - https://arxiv.org/abs/2610.09857
  - https://github.com/Zjj587/MILD-AprilVINS

Review scope: public_calibration_and_tools_without_verified_benchmark_image_release_2026-12-07

## ODGS-SLAM

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://openaccess.thecvf.com/content/CVPR2026/html/Spiss_ODGS-SLAM_Omnidirectional_Gaussian_Splatting_SLAM_CVPR_2026_paper.html
  - https://odgs-slam.github.io/
  - https://github.com/odgs-slam/odgs-slam

Review scope: carried_forward_from_existing_source_review

## ODGS-SLAM Dataset

panoramic, fisheye, wide, perspective, multi

- panoramic / stitched: Real Pro/X4 sequences provide stitched ERP; synthetic ERP renders form separate subsets. 真实Pro/X4序列提供拼接ERP；另有合成ERP渲染子集。
  - https://researchdata.uibk.ac.at/records/z6f6r-sjc65
  - https://researchdata.uibk.ac.at/api/records/z6f6r-sjc65
  - https://researchdata.uibk.ac.at/records/z6f6r-sjc65/files/indoor_real_world_README.md?download=1
- fisheye / direct: Real Pro supplies six lens streams, while X4 release is ERP-only; synthetic versions simulate the rig. 真实Pro提供六路镜头流，X4发布仅ERP；合成版本模拟相机装置。
  - https://researchdata.uibk.ac.at/records/z6f6r-sjc65
  - https://researchdata.uibk.ac.at/api/records/z6f6r-sjc65
  - https://researchdata.uibk.ac.at/records/z6f6r-sjc65/files/indoor_real_world_README.md?download=1
- perspective / rendered: The synthetic subset additionally provides a 113-degree perspective camera; it is a separate synthetic protocol. 合成子集另提供113度透视相机，属于独立合成协议。
  - https://researchdata.uibk.ac.at/records/z6f6r-sjc65
  - https://researchdata.uibk.ac.at/api/records/z6f6r-sjc65
  - https://researchdata.uibk.ac.at/records/z6f6r-sjc65/files/indoor_real_world_README.md?download=1

Review scope: carried_forward_from_existing_source_review

## OmniVLoc

panoramic

- panoramic / direct: Section III-B explicitly defines ERP observations; internal cubemap feature extraction does not create standalone pinhole or raw-fisheye support. 第 III-B 节明确规定 ERP 观测；内部 cubemap 特征提取不构成独立针孔或原始鱼眼输入支持。
  - https://arxiv.org/html/2610.27522v1
  - https://arxiv.org/pdf/2610.27522v1

Review scope: focused_primary_source_recheck_2026-10-26

## OpenVIO

panoramic, fisheye, wide, perspective, multi

- panoramic / direct: Released EQUIRECTANGULAR mode consumes an already two-lens-stitched complete ERP directly, plus IMU. It is monocular; the ERP correction models angle and inter-lens exposure errors, not a separate stereo baseline. 公开 EQUIRECTANGULAR 模式直接接收已由双镜头拼接的完整 ERP 与 IMU，属于单目；修正角度及镜头间曝光误差，不构成独立双目基线。
  - https://arxiv.org/abs/2610.41671v1
  - https://github.com/93won/openvio/blob/997de9b8a66a372ab5b15506a1bde957592ad356/doc/camera_models.md
  - https://github.com/93won/openvio/blob/997de9b8a66a372ab5b15506a1bde957592ad356/doc/configuration.md
- fisheye / direct: Released calibrated FISHEYE_EQUIDISTANT input supports mono or physical-baseline stereo with IMU. This is a separate raw-fisheye input, not inferred from capture optics of an ERP stream. 已发布标定 FISHEYE_EQUIDISTANT 入口支持鱼眼单目或实体基线双目＋IMU，属于独立原始鱼眼模式，不是从 ERP 采集镜头推断。
  - https://arxiv.org/abs/2610.41671v1
  - https://github.com/93won/openvio/blob/997de9b8a66a372ab5b15506a1bde957592ad356/doc/camera_models.md
  - https://github.com/93won/openvio/blob/997de9b8a66a372ab5b15506a1bde957592ad356/doc/configuration.md
- perspective / direct: Released PINHOLE_RADTAN input supports calibrated pinhole mono/stereo with IMU; stereo pair extrinsics are supplied. 公开 PINHOLE_RADTAN 入口支持已标定针孔单目／双目＋IMU，双目需给定相机对外参。
  - https://arxiv.org/abs/2610.41671v1
  - https://github.com/93won/openvio/blob/997de9b8a66a372ab5b15506a1bde957592ad356/doc/camera_models.md
  - https://github.com/93won/openvio/blob/997de9b8a66a372ab5b15506a1bde957592ad356/doc/configuration.md

Review scope: focused_primary_source_recheck_2026-11-09

## P2U-SLAM

fisheye, wide

- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://arxiv.org/abs/2409.10143
  - https://github.com/BambValley/P2U-SLAM

Review scope: focused_primary_source_recheck_2026-10-20

## PanoAir

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://arxiv.org/abs/2604.00852
  - https://arxiv.org/html/2604.00852v1
  - https://drive.google.com/file/d/1lG1Upn6yi-N6tYpEHAt6dfR1uhzNtWbT/view

Review scope: carried_forward_from_existing_source_review

## PanoAir

panoramic, fisheye, wide, perspective, multi

- panoramic / stitched: The documented ERP stream is stitched from a dual-fisheye camera. 所记录ERP流由双鱼眼相机拼接。
  - https://github.com/YYWumm/PanoAir
  - https://arxiv.org/abs/2604.00852
- fisheye / direct: Dual-fisheye ROS recordings are separately documented. 文档另列双鱼眼ROS录制。
  - https://github.com/YYWumm/PanoAir
  - https://arxiv.org/abs/2604.00852
- perspective / reprojected: Virtual pinhole streams are derived from the panoramic capture. 虚拟针孔流由全景采集派生。
  - https://github.com/YYWumm/PanoAir
  - https://arxiv.org/abs/2604.00852

Review scope: carried_forward_from_existing_source_review

## PanoCARLA (dynamic)

panoramic

- panoramic / rendered: A released full ERP product is rendered from six co-centered virtual views; access is gated. Internal cubemap capture does not make a baseline stereo dataset. 已发布完整 ERP 产品由六个共心虚拟视图渲染合成，获取有门控；内部 cubemap 采集不构成有基线立体数据。
  - https://huggingface.co/datasets/Soon122/PanoCARLA
  - https://huggingface.co/api/datasets/Soon122/PanoCARLA
  - https://github.com/ChuanxinSong/PanoCARLA/blob/main/stage2/equi_extract_for_fov100_multiprocess.py

Review scope: focused_primary_source_recheck_2026-11-09

## PanoCARLA-Static

panoramic

- panoramic / rendered: Six synchronized virtual views are combined into ERP; the delivered depth is radial range. 六个同步虚拟视图组合为ERP，提供径向距离深度。
  - https://huggingface.co/datasets/Soon122/PanoCARLA-Static
  - https://huggingface.co/api/datasets/Soon122/PanoCARLA-Static
  - https://github.com/ChuanxinSong/PanoCARLA

Review scope: carried_forward_from_existing_source_review

## PanoGS-SLAM

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://arxiv.org/abs/2609.17387
  - https://arxiv.org/html/2609.17387v1

Review scope: carried_forward_from_existing_source_review

## PanoLoop

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://doi.org/10.1111/cgf.70607
  - https://diglib7.eg.org/items/288b7b5d-7f87-4f03-b700-fc683d0c60e2
  - https://diglib7.eg.org/bitstreams/55a9089c-0201-403e-bd17-e58872d044fd/download

Review scope: carried_forward_from_existing_source_review

## PanoRecon

panoramic

- panoramic / stitched: The paper exports X4 video as ERP, but a complete benchmark archive is not confirmed. Raw fisheye or physical stereo products are not established; internal perspective rigs do not create a baseline. 论文将 X4 视频导出为 ERP，完整基准压缩包尚未确证。未确立原始鱼眼或物理双目产品；内部透视 rig 不构成立体基线。
  - https://arxiv.org/html/2610.36876v1
  - https://zhuoxiaoli.github.io/HoloRecon_page/

Review scope: focused_primary_source_recheck_2026-11-02

## Spatial Foundry

panoramic, perspective

- panoramic / rendered: Paper explicitly specifies equirectangular rendered products; full numeric release not confirmed. 论文明确ERP渲染产品，完整数值发布尚未确认。
  - https://arxiv.org/abs/2611.17318v1
  - https://arxiv.org/html/2611.17318v1
- perspective / rendered: Calibrated pinhole views are described as rendered products; no physical stereo rig verified. 论文描述已标定针孔渲染图，未核实物理立体rig。
  - https://arxiv.org/abs/2611.17318v1
  - https://arxiv.org/html/2611.17318v1

Review scope: focused_primary_source_review_2026-11-23

## Stipple

fisheye, perspective, wide, multi

- fisheye / direct: Paper explicitly trains on raw KB4 fisheye tracking views; known lens/rig calibration required, no ERP inference claimed. 论文明确在原始KB4鱼眼跟踪图上训练建图，需镜头／rig标定，不推断ERP入口。
  - https://arxiv.org/abs/2608.00931v2
- perspective / direct: RT8 radial-tangential model and raw EuRoC perspective-camera evaluation are explicit; this is a calibrated physical stereo input. 明确RT8模型及原始EuRoC透视评测，属于已标定实物双目输入。
  - https://arxiv.org/abs/2608.00931v2

Review scope: focused_primary_paper_and_visible_release_review_2026-12-07

## SynPano

panoramic

- panoramic / rendered: The downloadable RGB PNGs are Blender-rendered complete 2:1 ERP frames. No raw fisheye or physical/simulated stereo baseline is documented for this product. 可下载 RGB PNG 是 Blender 渲染的完整 2:1 ERP 图像；该产品未记录原始鱼眼或物理/仿真立体基线。
  - https://github.com/guoxf304/SynPano-Dataset
  - https://huggingface.co/api/datasets/gxfzju/SynPano

Review scope: focused_primary_source_recheck_2026-11-02

## S²D-FVO

panoramic, fisheye, wide, perspective

- panoramic / direct: Fisheye images are remapped to ERP for tracking/DepthNet. ERP and pinhole support also have separate TartanAirV2 depth and VO experiments in TablesXIV-XV; support is not inferred from remapping alone. 鱼眼内部重映射到 ERP；表XIV—XV还单独评测 TartanAirV2 的 ERP／针孔深度与VO，三类支持并非仅由内部重映射推断。
  - https://arxiv.org/abs/2611.11934v1
  - https://arxiv.org/html/2611.11934v1
- fisheye / direct: Fisheye images are remapped to ERP for tracking/DepthNet. ERP and pinhole support also have separate TartanAirV2 depth and VO experiments in TablesXIV-XV; support is not inferred from remapping alone. 鱼眼内部重映射到 ERP；表XIV—XV还单独评测 TartanAirV2 的 ERP／针孔深度与VO，三类支持并非仅由内部重映射推断。
  - https://arxiv.org/abs/2611.11934v1
  - https://arxiv.org/html/2611.11934v1
- perspective / direct: Fisheye images are remapped to ERP for tracking/DepthNet. ERP and pinhole support also have separate TartanAirV2 depth and VO experiments in TablesXIV-XV; support is not inferred from remapping alone. 鱼眼内部重映射到 ERP；表XIV—XV还单独评测 TartanAirV2 的 ERP／针孔深度与VO，三类支持并非仅由内部重映射推断。
  - https://arxiv.org/abs/2611.11934v1
  - https://arxiv.org/html/2611.11934v1

Review scope: focused_primary_source_review_2026-11-23

## WHOLE

panoramic

- panoramic / stitched: Released stitched ERP video and ROS images; lens intrinsics do not establish a raw-fisheye image product. 已发布拼接ERP视频与ROS图像；镜头内参不证明原始鱼眼图像产品。
  - https://huggingface.co/datasets/InSAI-Lab/WHOLE
  - https://huggingface.co/datasets/InSAI-Lab/WHOLE/blob/main/calibration/README.md

Review scope: focused_primary_source_review_2026-11-30

## sqrtVINS 360 (Hilti2026)

fisheye, wide, multi

- fisheye / direct: Both cameras use calibrated EUCM. ERP projection appears internally for descriptors/database; a stitched full-ERP external estimator entry is not demonstrated. 两相机均用已标定EUCM；ERP仅用于内部描述子／数据库，未证明外部拼接完整ERP入口。
  - https://arxiv.org/abs/2611.20568v1
  - https://arxiv.org/html/2611.20568v1

Review scope: focused_primary_source_review_2026-11-23

## MASt3R-SLAM

perspective

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/pdf/2412.12392
  - https://edexheim.github.io/mast3r-slam/
  - https://github.com/rmurai0610/MASt3R-SLAM

Review scope: carried_forward_from_existing_source_review

## OKVIS2-X

multi, perspective, fisheye

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/abs/2510.04612
  - https://github.com/ethz-mrl/OKVIS2-X
- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://arxiv.org/abs/2510.04612
  - https://github.com/ethz-mrl/OKVIS2-X

Review scope: carried_forward_from_existing_source_review

## Oxford Spires

fisheye, wide, multi

- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://dynamic.robots.ox.ac.uk/datasets/oxford-spires/
  - https://github.com/ori-drs/oxford_spires_dataset
  - https://arxiv.org/abs/2411.10546

Review scope: carried_forward_from_existing_source_review

## PanoSLAM (Panoptic)

perspective

- perspective / direct: Panoptic scene reconstruction consumes perspective RGB-D; Pano in the name does not denote panoramic ERP input. 全景语义场景重建使用透视RGB-D；名称Pano不代表全景ERP输入。
  - https://arxiv.org/abs/2501.00352
  - https://github.com/runnanchen/PanoSLAM

Review scope: carried_forward_from_existing_source_review

## ToF-360

panoramic

- panoramic / stitched: The released RGB-D products are ERP converted from dual-fisheye capture. A downloadable raw-fisheye modality was not established by the current card/directories. 已发布RGB-D产品由双鱼眼采集转换为ERP；当前数据卡和目录未确立可下载的原始鱼眼模态。
  - https://huggingface.co/datasets/COLE-Ricoh/ToF-360
  - https://huggingface.co/datasets/COLE-Ricoh/ToF-360/tree/main/Hospital
  - https://huggingface.co/datasets/COLE-Ricoh/ToF-360/tree/main/Office_Room_1

Review scope: focused_primary_source_recheck_2026-10-20

## 360-VIO

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://ieeexplore.ieee.org/document/10373205/
  - https://shengyang93.github.io/publication/2023-360-vio/
  - https://chen-xieyuanli.github.io/_pages/includes/pub/

Review scope: carried_forward_from_existing_source_review

## 360Loc

panoramic, fisheye, wide, perspective

- panoramic / direct: Original panoramic reference/query images are provided. 提供原始全景参考/查询图。
  - https://huajianup.github.io/research/360Loc/
  - https://github.com/HuajianUP/360Loc
  - https://openaccess.thecvf.com/content/CVPR2024/html/Huang_360Loc_A_Dataset_and_Benchmark_for_Omnidirectional_Visual_Localization_with_CVPR_2024_paper.html
- fisheye / reprojected: Fisheye queries are lower-FoV virtual views generated from original panoramas. 鱼眼查询是由原始全景生成的较小视场虚拟视图。
  - https://huajianup.github.io/research/360Loc/
  - https://github.com/HuajianUP/360Loc
  - https://openaccess.thecvf.com/content/CVPR2024/html/Huang_360Loc_A_Dataset_and_Benchmark_for_Omnidirectional_Visual_Localization_with_CVPR_2024_paper.html
- perspective / reprojected: Pinhole queries are virtual crops/reprojections of original panoramas, not extra physical cameras. 针孔查询为原全景的虚拟裁剪/重投影，不是额外物理相机。
  - https://huajianup.github.io/research/360Loc/
  - https://github.com/HuajianUP/360Loc
  - https://openaccess.thecvf.com/content/CVPR2024/html/Huang_360Loc_A_Dataset_and_Benchmark_for_Omnidirectional_Visual_Localization_with_CVPR_2024_paper.html

Review scope: carried_forward_from_existing_source_review

## 360ORB-SLAM

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://arxiv.org/abs/2401.10560
  - https://arxiv.org/html/2401.10560v1

Review scope: carried_forward_from_existing_source_review

## DBA-Fusion

perspective, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/pdf/2403.13714
  - https://github.com/GREAT-WHU/DBA-Fusion

Review scope: carried_forward_from_existing_source_review

## DPV-SLAM

perspective

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/abs/2408.01654
  - https://github.com/princeton-vl/DPVO

Review scope: carried_forward_from_existing_source_review

## MonoGS

perspective, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/abs/2312.06741
  - https://rmurai.co.uk/projects/GaussianSplattingSLAM/
  - https://github.com/muskie82/MonoGS

Review scope: carried_forward_from_existing_source_review

## SplaTAM

perspective

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://spla-tam.github.io/assets/SplaTAM.pdf
  - https://spla-tam.github.io/
  - https://github.com/spla-tam/SplaTAM

Review scope: carried_forward_from_existing_source_review

## Aria Digital Twin

fisheye, wide, multi

- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://facebookresearch.github.io/projectaria_tools/docs/open_datasets/aria_digital_twin_dataset
  - https://facebookresearch.github.io/projectaria_tools/docs/open_datasets/aria_digital_twin_dataset/data_format
  - https://facebookresearch.github.io/projectaria_tools/docs/open_datasets/aria_digital_twin_dataset/dataset_download

Review scope: carried_forward_from_existing_source_review

## DPVO

perspective

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/abs/2208.04726
  - https://github.com/princeton-vl/DPVO

Review scope: carried_forward_from_existing_source_review

## GO-SLAM

perspective, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/abs/2309.02436
  - https://youmi-zym.github.io/projects/GO-SLAM/
  - https://github.com/youmi-zym/GO-SLAM

Review scope: carried_forward_from_existing_source_review

## LF-VISLAM

fisheye, wide

- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://arxiv.org/abs/2209.05167
  - https://github.com/flysoaryun/LF-VISLAM

Review scope: focused_primary_source_recheck_2026-10-20

## 360VO

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://huajianup.github.io/research/360VO/360VO_ICRA2022.pdf
  - https://huajianup.github.io/research/360VO/
  - https://researchportal.hkust.edu.hk/en/publications/360vo-visual-odometry-using-a-single-360-camera/

Review scope: carried_forward_from_existing_source_review

## Deep360

panoramic, multi

- panoramic / rendered: CARLA renders provide several physically separated virtual panoramic viewpoints. CARLA渲染提供多个具有空间基线的虚拟全景视点。
  - https://github.com/nju-ee/MODE-2022
  - https://link.springer.com/chapter/10.1007/978-3-031-19827-4_12
  - https://www.ecva.net/papers/eccv_2022/papers_ECCV/papers/136930192.pdf

Review scope: carried_forward_from_existing_source_review

## Hilti-Oxford 2022

fisheye, wide, multi

- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://hilti-challenge.com/dataset-2022
  - https://arxiv.org/abs/2208.09825

Review scope: carried_forward_from_existing_source_review

## KITTI-360

fisheye, wide, perspective, multi

- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://www.cvlibs.net/datasets/kitti-360/
  - https://www.cvlibs.net/datasets/kitti-360/documentation.php
  - https://arxiv.org/abs/2109.13410
- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://www.cvlibs.net/datasets/kitti-360/
  - https://www.cvlibs.net/datasets/kitti-360/documentation.php
  - https://arxiv.org/abs/2109.13410

Review scope: carried_forward_from_existing_source_review

## OKVIS2

multi, perspective, fisheye

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/abs/2202.09199
  - https://github.com/ethz-mrl/okvis2
- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://arxiv.org/abs/2202.09199
  - https://github.com/ethz-mrl/okvis2

Review scope: carried_forward_from_existing_source_review

## PatchMatch-Stereo-Panorama

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://arxiv.org/abs/2211.16266
  - https://github.com/RoblabWh/PatchMatch
  - https://github.com/RoblabWh/PatchMatch/blob/main/LICENSE

Review scope: carried_forward_from_existing_source_review

## CodeVIO

perspective

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/pdf/2012.10133

Review scope: carried_forward_from_existing_source_review

## DROID-SLAM

perspective, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/abs/2108.10869
  - https://github.com/princeton-vl/DROID-SLAM

Review scope: carried_forward_from_existing_source_review

## HM3D

perspective

- perspective / rendered: Real scanned meshes support perspective observations rendered under an explicit Habitat camera protocol; fixed image sequences are not the source release. 真实扫描网格可依明确Habitat相机协议渲染透视观测；源发布并非固定图像序列。
  - https://aihabitat.org/datasets/hm3d/
  - https://arxiv.org/abs/2109.08238

Review scope: carried_forward_from_existing_source_review

## Hilti SLAM 2021

fisheye, wide, multi

- fisheye / direct: The official calibration declares all five raw cameras as KannalaBrandt, 1440x1080. The rig has about 270-degree combined coverage, without stitched ERP. 官方标定将五路原始相机均声明为KannalaBrandt，1440×1080；装置总覆盖约270度，没有拼接ERP。
  - https://huggingface.co/datasets/Hilti-Research/hilti-slam-challenge-2021/blob/main/calibration.yaml
  - https://arxiv.org/html/2109.11316

Review scope: focused_primary_source_recheck_2026-10-20

## Hypersim

perspective

- perspective / rendered: Synthetic perspective RGB-D products are rendered, with supplied camera metadata. 提供合成透视RGB-D渲染产品及相机元数据。
  - https://github.com/apple-aiml-research/ml-hypersim
  - https://arxiv.org/abs/2011.02523

Review scope: carried_forward_from_existing_source_review

## ORB-SLAM3

perspective, fisheye, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/abs/2007.11898
  - https://github.com/UZ-SLAMLab/ORB_SLAM3
- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://arxiv.org/abs/2007.11898
  - https://github.com/UZ-SLAMLab/ORB_SLAM3

Review scope: carried_forward_from_existing_source_review

## OmniScenes

panoramic

- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://github.com/82magnolia/piccolo
  - https://github.com/82magnolia/panoramic-localization
  - https://github.com/82magnolia/piccolo#downloading-omniscenes-update-new-scenes-added

Review scope: carried_forward_from_existing_source_review

## Pano3D

panoramic

- panoramic / rendered: The released ERP benchmark re-renders Matterport3D/GibsonV2 geometry. 已发布ERP基准重新渲染Matterport3D/GibsonV2几何。
  - https://vcl3d.github.io/Pano3D/
  - https://arxiv.org/abs/2109.02749
  - https://github.com/VCL3D/Pano3D

Review scope: carried_forward_from_existing_source_review

## Basalt

perspective, fisheye, wide, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/abs/1904.06504
  - https://cvg.cit.tum.de/research/vslam/basalt
  - https://gitlab.com/VladyslavUsenko/basalt
- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://arxiv.org/abs/1904.06504
  - https://cvg.cit.tum.de/research/vslam/basalt
  - https://gitlab.com/VladyslavUsenko/basalt

Review scope: carried_forward_from_existing_source_review

## D3VO

perspective

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/pdf/2003.01060
  - https://cvg.cit.tum.de/research/vslam/d3vo

Review scope: carried_forward_from_existing_source_review

## Newer College

fisheye, wide, perspective, multi

- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://ori-drs.github.io/newer-college-dataset/
  - https://ori-drs.github.io/newer-college-dataset/ground-truth/
  - https://ori-drs.github.io/newer-college-dataset/download/
- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://ori-drs.github.io/newer-college-dataset/
  - https://ori-drs.github.io/newer-college-dataset/ground-truth/
  - https://ori-drs.github.io/newer-college-dataset/download/

Review scope: carried_forward_from_existing_source_review

## OmniSLAM

multi, fisheye, wide

- fisheye / direct: A wide-baseline physical fisheye rig yields surrounding coverage; this is not a single stitched ERP input. 广基线物理鱼眼装置提供环视覆盖，不是单张拼接ERP输入。
  - https://arxiv.org/abs/2003.08056
  - https://sites.google.com/view/chwon

Review scope: carried_forward_from_existing_source_review

## OpenVINS

perspective, fisheye, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://pgeneva.com/downloads/papers/Geneva2020ICRA.pdf
  - https://docs.openvins.com/
  - https://github.com/rpng/open_vins
- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://pgeneva.com/downloads/papers/Geneva2020ICRA.pdf
  - https://docs.openvins.com/
  - https://github.com/rpng/open_vins

Review scope: carried_forward_from_existing_source_review

## Structured3D

panoramic, perspective

- panoramic / rendered: Released synthetic ERP images are rendered from designed indoor geometry. 已发布合成ERP图由设计的室内几何渲染。
  - https://structured3d-dataset.org/
  - https://github.com/bertjiazheng/Structured3D
  - https://github.com/bertjiazheng/Structured3D/blob/master/data_organization.md
- perspective / rendered: Separate perspective renders are released; they are not just virtual patches created inside a depth model. 另发布独立透视渲染，并非深度模型内部生成的虚拟patch。
  - https://structured3d-dataset.org/
  - https://github.com/bertjiazheng/Structured3D
  - https://github.com/bertjiazheng/Structured3D/blob/master/data_organization.md

Review scope: carried_forward_from_existing_source_review

## TartanAir V2

panoramic, fisheye, wide, perspective, multi

- panoramic / reprojected: Official equirect products/custom ERP outputs are resampled from pinhole cube faces; record the archive/generation convention. 官方equirect产品及自定义ERP输出由针孔立方体面重采样，需固定压缩包与生成约定。
  - https://tartanair.org/
  - https://tartanair.org/modalities.html
  - https://tartanair.org/examples.html
- fisheye / reprojected: Official fish products/custom cameras are resampled from pinhole cube faces; they are not independent physical fisheye captures. 官方fish产品及自定义相机由针孔立方体面重采样，并非独立物理鱼眼采集。
  - https://tartanair.org/
  - https://tartanair.org/modalities.html
  - https://tartanair.org/examples.html
- perspective / rendered: Raw data are rendered pinhole cube faces at two stereo centers. 原始数据是在两个立体中心渲染的针孔立方体面。
  - https://tartanair.org/
  - https://tartanair.org/modalities.html
  - https://tartanair.org/examples.html

Review scope: carried_forward_from_existing_source_review

## DIODE

perspective

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://diode-dataset.org/
  - https://github.com/diode-dataset/diode-devkit
  - https://arxiv.org/html/1908.00463v1

Review scope: carried_forward_from_existing_source_review

## Replica

perspective

- perspective / rendered: The source asset is a reconstructed scene mesh; perspective RGB-D sequences depend on a chosen renderer/export protocol. 源资产是重建场景网格；透视RGB-D序列依赖所选渲染和导出协议。
  - https://github.com/facebookresearch/Replica-Dataset
  - https://github.com/facebookresearch/Replica-Dataset/blob/main/LICENSE
  - https://arxiv.org/abs/1906.05797

Review scope: carried_forward_from_existing_source_review

## WoodScape

fisheye, wide, multi

- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://github.com/valeoai/WoodScape
  - https://arxiv.org/abs/1905.01489

Review scope: carried_forward_from_existing_source_review

## stella_vslam

perspective, fisheye, panoramic, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/abs/1910.01122
  - https://stella-cv.readthedocs.io/en/latest/
  - https://github.com/stella-cv/stella_vslam
- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://arxiv.org/abs/1910.01122
  - https://stella-cv.readthedocs.io/en/latest/
  - https://github.com/stella-cv/stella_vslam
- panoramic / direct: ERP/panoramic input is documented; internal virtual views do not add another input-camera category. 文档明确包含全景输入；内部虚拟视图不构成另一种外部相机输入类别。
  - https://arxiv.org/abs/1910.01122
  - https://stella-cv.readthedocs.io/en/latest/
  - https://github.com/stella-cv/stella_vslam

Review scope: carried_forward_from_existing_source_review

## 3D60

panoramic, multi

- panoramic / rendered: ERP center/right/up products are rendered from scanned or synthetic interiors; the stereo offsets are virtual camera positions. ERP中心、右侧、上方产品由扫描或合成室内场景渲染；立体偏移为虚拟相机位置。
  - https://vcl3d.github.io/3D60/
  - https://arxiv.org/abs/1807.09620

Review scope: carried_forward_from_existing_source_review

## Gibson / GibsonV2

panoramic, perspective

- panoramic / rendered: Panoramic support denotes the documented Pano3D/GV2 derivative, not all original Gibson archives. 全景指已记录的Pano3D/GV2派生版，不代表全部原始Gibson压缩包。
  - https://gibsonenv.github.io/
  - https://stanfordvl.github.io/iGibson/dataset.html
  - https://vcl3d.github.io/Pano3D/
- perspective / rendered: Perspective observations are generated through the Gibson/iGibson simulator. 透视观测由Gibson/iGibson仿真器生成。
  - https://gibsonenv.github.io/
  - https://stanfordvl.github.io/iGibson/dataset.html
  - https://vcl3d.github.io/Pano3D/

Review scope: carried_forward_from_existing_source_review

## TUM VI

fisheye, wide, multi

- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset
  - https://arxiv.org/abs/1804.06120

Review scope: carried_forward_from_existing_source_review

## VINS-Fusion

perspective, fisheye, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://arxiv.org/abs/1708.03852
  - https://github.com/HKUST-Aerial-Robotics/VINS-Fusion
- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://arxiv.org/abs/1708.03852
  - https://github.com/HKUST-Aerial-Robotics/VINS-Fusion

Review scope: carried_forward_from_existing_source_review

## KITTI Depth

perspective

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://www.cvlibs.net/datasets/kitti/eval_depth.php?benchmark=depth_prediction
  - https://arxiv.org/abs/1708.06500

Review scope: carried_forward_from_existing_source_review

## LaFiDa

fisheye, wide, multi

- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://www.ipf.kit.edu/english/code_1842.php
  - https://www.ipf.kit.edu/lafida.php
  - https://www.ipf.kit.edu/lafida_datasets.php

Review scope: carried_forward_from_existing_source_review

## Matterport3D

panoramic, perspective, multi

- panoramic / rendered: Panoramic depth uses a declared derivative such as 3D60/Pano3D; native calibrated perspective RGB-D/skyboxes should not be confused with every ERP export. 全景深度依赖3D60/Pano3D等明确派生协议；原始标定透视RGB-D/skybox不等于任意ERP导出。
  - https://niessner.github.io/Matterport/
  - https://github.com/niessner/Matterport/blob/master/data_organization.md
  - https://github.com/niessner/Matterport
- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://niessner.github.io/Matterport/
  - https://github.com/niessner/Matterport/blob/master/data_organization.md
  - https://github.com/niessner/Matterport

Review scope: carried_forward_from_existing_source_review

## Oxford RobotCar

fisheye, wide, perspective, multi

- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://robotcar-dataset.robots.ox.ac.uk/
  - https://robotcar-dataset.robots.ox.ac.uk/documentation/
  - https://arxiv.org/abs/2002.10152
- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://robotcar-dataset.robots.ox.ac.uk/
  - https://robotcar-dataset.robots.ox.ac.uk/documentation/
  - https://arxiv.org/abs/2002.10152

Review scope: carried_forward_from_existing_source_review

## SVO Pro

perspective, fisheye, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://rpg.ifi.uzh.ch/svo_pro.html
  - https://github.com/uzh-rpg/rpg_svo_pro_open
- fisheye / direct: Fisheye observations are documented; camera-specific calibration and valid image domains still apply. 文档明确包含鱼眼观测，仍需使用对应标定与有效成像区域。
  - https://rpg.ifi.uzh.ch/svo_pro.html
  - https://github.com/uzh-rpg/rpg_svo_pro_open

Review scope: carried_forward_from_existing_source_review

## Stanford2D3D / 2D-3D-S

panoramic, perspective

- panoramic / direct: The official pano modality provides ERP products alongside separate perspective products. 官方pano模态提供ERP产品，同时有独立透视产品。
  - https://github.com/alexsax/2D-3D-Semantics
  - https://arxiv.org/abs/1702.01105
- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://github.com/alexsax/2D-3D-Semantics
  - https://arxiv.org/abs/1702.01105

Review scope: carried_forward_from_existing_source_review

## EuRoC MAV

perspective, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://projects.asl.ethz.ch/datasets/euroc-mav/
  - https://doi.org/10.1177/0278364915620033

Review scope: carried_forward_from_existing_source_review

## RPG Multi-FoV

fisheye, wide, perspective

- fisheye / rendered: A rendered 180-degree fisheye run is separate from perspective and catadioptric optics. 180度鱼眼渲染运行与透视、折反射光学运行独立。
  - https://rpg.ifi.uzh.ch/fov.html
  - https://rpg.ifi.uzh.ch/docs/ICRA16_Zhang.pdf
  - https://rpg.ifi.uzh.ch/datasets/rpg_urban_pinhole_info.tar.gz
- perspective / rendered: A rendered 90-degree perspective run is separately released with calibration, poses and optical-ray depth. 另发布90度透视渲染运行，配套标定、位姿及沿光线深度。
  - https://rpg.ifi.uzh.ch/fov.html
  - https://rpg.ifi.uzh.ch/docs/ICRA16_Zhang.pdf
  - https://rpg.ifi.uzh.ch/datasets/rpg_urban_pinhole_info.tar.gz

Review scope: carried_forward_from_existing_source_review

## KITTI Odometry

perspective, multi

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://www.cvlibs.net/datasets/kitti/eval_odometry.php
  - https://www.cvlibs.net/datasets/kitti/
  - https://doi.org/10.1109/CVPR.2012.6248074

Review scope: carried_forward_from_existing_source_review

## NYU Depth V2

perspective

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://cs.nyu.edu/~fergus/datasets/nyu_depth_v2.html
  - https://cs.nyu.edu/~fergus/datasets/indoor_seg_support.pdf

Review scope: carried_forward_from_existing_source_review

## TUM RGB-D

perspective

- perspective / direct: Pinhole/perspective observations are documented; this does not establish raw fisheye or ERP support. 文档明确包含针孔/透视观测；这不等于支持原始鱼眼或 ERP。
  - https://cvg.cit.tum.de/data/datasets/rgbd-dataset
  - https://cvg.cit.tum.de/data/datasets/rgbd-dataset/file_formats
  - https://doi.org/10.1109/IROS.2012.6385773

Review scope: carried_forward_from_existing_source_review
