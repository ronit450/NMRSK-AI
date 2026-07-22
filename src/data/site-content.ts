export type SolutionCard = {
  title: string;
  sub: string;
  img: string;
  tags: string[];
  category: string;
  details?: CaseDetail;
};

export const solutionCards: SolutionCard[] = [
  { title: "Inventory Automation", sub: "Real-time counting · 247 items detected", img: "/images/warehouse_inventory_card.png", tags: ["YOLO", "Counting", "99.2%"], category: "Logistics",
    details: { img: "/images/warehouse_inventory_card.png",
      challenge: "Manual stock counts are slow, error-prone, and can't keep pace with a high-throughput warehouse — driving shipping delays and costly inventory write-offs.",
      solution: "We deploy overhead and fixed cameras running a YOLO counting model trained on your specific SKUs. It produces continuous, real-time counts and syncs discrepancies straight into your WMS via API.",
      stack: ["YOLOv8", "Counting", "OpenCV", "FastAPI", "RTSP"],
      results: [{ val: "247", label: "Items detected/frame" }, { val: "99.2%", label: "Counting accuracy" }, { val: "Real-time", label: "Continuous count" }] } },
  { title: "Traffic Analytics", sub: "Vehicle tracking · Speed estimation", img: "/images/traffic_lights_card.png", tags: ["ByteTrack", "Flow Analysis", "Re-ID"], category: "Smart Cities",
    details: { img: "/images/traffic_lights_card.png",
      challenge: "Cities lack real-time visibility into vehicle flow, speed, and incidents — signal timing stays static and incidents are found late through citizen reports.",
      solution: "We run detection plus multi-object tracking on existing intersection cameras to measure vehicle counts, speeds, and flow efficiency, and flag incidents the moment they happen.",
      stack: ["ByteTrack", "YOLOv8", "Speed Estimation", "Flow Analysis", "Re-ID"],
      results: [{ val: "43", label: "Vehicles tracked" }, { val: "42 km/h", label: "Avg speed" }, { val: "89%", label: "Flow efficiency" }] } },
  { title: "Manufacturing QC", sub: "Defect detection · 1,245 inspected", img: "/images/defects_card.png", tags: ["Anomaly", "Heatmaps", "99.5%"], category: "Manufacturing",
    details: { img: "/images/defects_card.png",
      challenge: "Manual QC can only sample a fraction of the line, letting defects slip through and driving warranty claims and scrap costs.",
      solution: "We install high-speed cameras and an anomaly-detection model that inspects 100% of output at line speed, with heatmap overlays that localize each defect for the operator.",
      stack: ["Anomaly Detection", "EfficientNet", "Heatmaps", "TensorRT"],
      results: [{ val: "1,245", label: "Units inspected" }, { val: "99.5%", label: "Pass-rate accuracy" }, { val: "6", label: "Defects caught" }] } },
  { title: "OCR & Document AI", sub: "Data extraction · 0.42s processing", img: "/images/ocr_card.png", tags: ["PaddleOCR", "LayoutLM", "99.3%"], category: "Operations",
    details: { img: "/images/ocr_card.png",
      challenge: "Manual data entry from invoices, forms, and receipts is slow and inconsistent, bottlenecking every downstream workflow that depends on the data.",
      solution: "A multi-stage pipeline — document classification, layout analysis, OCR, and entity extraction — turns any document into structured JSON that drops straight into your systems.",
      stack: ["PaddleOCR", "LayoutLM", "NER", "FastAPI"],
      results: [{ val: "12/12", label: "Fields extracted" }, { val: "99.3%", label: "Extraction confidence" }, { val: "0.42s", label: "Per-document time" }] } },
  { title: "Retail Intelligence", sub: "Shelf analytics · Stock monitoring", img: "/images/inventory_card.png", tags: ["Planogram", "Compliance", "96.4%"], category: "Retail",
    details: { img: "/images/inventory_card.png",
      challenge: "Shelves go empty and planograms drift out of compliance without anyone noticing until sales drop and the day is lost.",
      solution: "Camera-based shelf analytics continuously detect products, out-of-stocks, and planogram compliance, alerting staff before revenue is lost.",
      stack: ["Planogram", "Detection", "Compliance", "RTSP"],
      results: [{ val: "132", label: "Products detected" }, { val: "8", label: "Out-of-stock alerts" }, { val: "96.4%", label: "Compliance" }] } },
  { title: "Multi-Object Tracking", sub: "67 objects · 98.1% accuracy", img: "/images/sol-tracking.png", tags: ["DeepSORT", "Re-ID", "Trajectories"], category: "Cross-Industry",
    details: { img: "/images/sol-tracking.png",
      challenge: "Tracking many objects across frames — and across cameras — with stable identities is hard; naive trackers lose IDs on occlusion and camera hand-offs.",
      solution: "We combine DeepSORT/ByteTrack with appearance-based Re-ID embeddings to hold identities through occlusion and across camera boundaries, producing clean, analyzable trajectories.",
      stack: ["DeepSORT", "Re-ID", "Trajectories", "ByteTrack"],
      results: [{ val: "67", label: "Objects tracked" }, { val: "98.1%", label: "Tracking accuracy" }, { val: "2", label: "ID switches" }] } },
  { title: "Worker Safety Monitoring", sub: "Pose estimation · 6 workers tracked", img: "/images/Pose_estimation.png", tags: ["Pose Estimation", "Keypoints", "Ergonomics"], category: "Workforce Safety",
    details: { img: "/images/Pose_estimation.png",
      challenge: "Manual lifting injuries and unsafe postures on warehouse and factory floors go unnoticed until an incident report is filed — by then the damage, and the liability, is already done.",
      solution: "A keypoint-detection model tracks full-body skeletons for every worker in frame, flagging risky postures (bent-back lifting, overreaching) in real time and logging ergonomic trends per zone and shift.",
      stack: ["Pose Estimation", "Keypoint Detection", "YOLO-Pose", "OpenCV", "RTSP"],
      results: [{ val: "6", label: "Workers tracked live" }, { val: "17", label: "Keypoints per person" }, { val: "Real-time", label: "Risk alerts" }] } },
];

export type SentinelCard = {
  name: string;
  sub: string;
  img: string;
  industry: string;
  details?: CaseDetail;
};

export const sentinelCards: SentinelCard[] = [
  { name: "Object Detection", sub: "70cm Imagery · 99.1% Confidence", img: "/images/object_detection_satellite.png", industry: "Defense",
    details: { img: "/images/object_detection_satellite.png",
      challenge: "Analysts manually scanning high-resolution satellite tiles for objects of interest is slow and doesn't scale across large areas of coverage.",
      solution: "A detection model fine-tuned on 70cm optical imagery locates and classifies objects across full scenes, outputting georeferenced results with per-object confidence.",
      stack: ["YOLOv8", "70cm Optical", "ONNX", "PostGIS", "GeoJSON"],
      results: [{ val: "32", label: "Objects detected" }, { val: "24 / 8", label: "Civilian / military" }, { val: "99.1%", label: "Confidence" }] } },
  { name: "Change Detection", sub: "Sentinel-2 Multi-temporal", img: "/images/sentinel/change-detection.png", industry: "Monitoring",
    details: { img: "/images/sentinel/change-detection.png",
      challenge: "Spotting what changed between two dates across a wide region — new construction, demolition, damage — is impractical to do by eye.",
      solution: "We align multi-temporal Sentinel-2 imagery and run change-vector analysis with a Siamese segmentation model to classify every change as new, removed, or modified.",
      stack: ["Sentinel-2", "Siamese CNN", "Change Vector Analysis", "GDAL"],
      results: [{ val: "3", label: "Change classes" }, { val: "Before / after", label: "Multi-temporal" }, { val: "10m", label: "Resolution" }] } },
  { name: "Building Damage", sub: "Post-Disaster Analysis", img: "/images/sentinel/building-damage.png", industry: "Disaster Response",
    details: { img: "/images/sentinel/building-damage.png",
      challenge: "After a disaster, responders need building-by-building damage assessment across a whole city in hours — often with cloud cover blocking optical imagery.",
      solution: "We fuse Sentinel-1 SAR coherence (which works through cloud) with pre/post Sentinel-2 optical change detection, classifying each structure into damage severity levels via a U-Net.",
      stack: ["U-Net", "Sentinel-1 SAR", "Sentinel-2", "Coherence Analysis", "GDAL"],
      results: [{ val: "2,843", label: "Buildings classified" }, { val: "127", label: "Destroyed" }, { val: "5", label: "Severity levels" }] } },
  { name: "Aircraft Detection", sub: "Airport Monitoring · 64 Objects", img: "/images/aircarft_detection.png", industry: "Defense",
    details: { img: "/images/aircarft_detection.png",
      challenge: "Monitoring aircraft counts and types across airfields from satellite imagery takes analysts days per report and doesn't scale to many sites.",
      solution: "A detection model tiles large scenes, runs batch GPU inference, and classifies aircraft by size class, delivering georeferenced counts in minutes instead of days.",
      stack: ["YOLOv8", "Sentinel-2", "TensorRT", "GeoJSON", "PostGIS"],
      results: [{ val: "64", label: "Aircraft detected" }, { val: "12/28/24", label: "Large/med/small" }, { val: "98.7%", label: "Confidence" }] } },
  { name: "Road Extraction", sub: "Network Analysis · 245km", img: "/images/sentinel/road-extraction.png", industry: "Infrastructure",
    details: { img: "/images/sentinel/road-extraction.png",
      challenge: "Rural regions often have no road maps at all, and traditional surveying takes months and costs hundreds of thousands.",
      solution: "A DeepLabV3+ segmentation model extracts and classifies road segments from Sentinel-2 imagery, then vectorizes them into a connected network graph exported as shapefiles.",
      stack: ["DeepLabV3+", "Sentinel-2", "NetworkX", "QGIS", "Shapefile"],
      results: [{ val: "245km", label: "Roads mapped" }, { val: "142 / 103", label: "Paved / unpaved km" }, { val: "98.7%", label: "Confidence" }] } },
  { name: "Land Cover", sub: "Multi-Class Segmentation", img: "/images/sentinel/land-cover.png", industry: "Environment",
    details: { img: "/images/sentinel/land-cover.png",
      challenge: "Tracking deforestation, agricultural expansion, and urban sprawl needs continuous, automated land-cover classification across huge areas.",
      solution: "A multi-temporal Sentinel-2 pipeline with a Random Forest + CNN ensemble classifies terrain into land-cover types on a fixed revisit cycle and flags significant change.",
      stack: ["CNN Ensemble", "Random Forest", "Sentinel-2", "NDVI", "Google Earth Engine"],
      results: [{ val: "6", label: "Land-cover classes" }, { val: "32.4%", label: "Forest cover" }, { val: "5-day", label: "Revisit cycle" }] } },
];

export const sentinelStats = [
  { value: "10m", label: "Spatial Resolution" },
  { value: "5 day", label: "Revisit Cycle" },
  { value: "13", label: "Spectral Bands" },
  { value: "SAR + Optical", label: "Dual Sensor Fusion" },
];

export type SentinelCase = {
  industry: string;
  title: string;
  challenge: string;
  stat1: string;
  label1: string;
  stat2: string;
  label2: string;
  details?: CaseDetail;
};

export const sentinelCases: SentinelCase[] = [
  { industry: "Defense", title: "Aircraft Detection Pipeline", challenge: "Automated detection and counting of military and civilian aircraft across airfields using Sentinel-2 70m optical imagery.", stat1: "99.1%", label1: "detection accuracy", stat2: "32", label2: "objects per scene",
    details: { img: "/images/sentinel-aircraft-detection.png",
      challenge: "A defense research institute needed automated detection and counting of military and civilian aircraft across multiple airfields from satellite imagery. Manual review of hundreds of high-res tiles was taking analysts days per report.",
      solution: "We built a custom YOLOv8-based detection model fine-tuned on Sentinel-2 optical imagery with 70cm resolution. The pipeline tiles large scenes, runs batch inference on GPU, applies NMS, and outputs georeferenced GeoJSON with confidence scores. Analysts now get results in minutes.",
      stack: ["YOLOv8", "Sentinel-2", "GeoJSON", "ONNX", "Python", "PostGIS"],
      results: [{ val: "99.1%", label: "Detection accuracy" }, { val: "32", label: "Objects per scene" }, { val: "< 5min", label: "Per tile processing" }] } },
  { industry: "Disaster Response", title: "Building Damage Assessment", challenge: "Post-earthquake damage classification across 2,800+ buildings using pre/post Sentinel imagery and SAR coherence analysis.", stat1: "2,843", label1: "buildings classified", stat2: "< 6hrs", label2: "from event to report",
    details: { img: "/images/sentinel-building-damage.png",
      challenge: "After a major earthquake, humanitarian teams needed rapid structural damage classification across an entire city — thousands of buildings, no time for ground surveys, and cloud cover blocking optical imagery.",
      solution: "We combined Sentinel-1 SAR coherence analysis (works through clouds) with pre/post-event Sentinel-2 optical change detection. A U-Net segmentation model classified damage into 4 severity levels. The full pipeline ran end-to-end in under 6 hours from event.",
      stack: ["U-Net", "Sentinel-1 SAR", "Sentinel-2", "Coherence Analysis", "GDAL", "PyTorch"],
      results: [{ val: "2,843", label: "Buildings classified" }, { val: "< 6hrs", label: "Event to report" }, { val: "4", label: "Damage severity levels" }] } },
  { industry: "Infrastructure", title: "Road Network Extraction", challenge: "Extracted and classified 245km of road network from Sentinel data for rural planning where no maps existed.", stat1: "245km", label1: "roads mapped", stat2: "98.7%", label2: "extraction confidence",
    details: { img: "/images/sentinel-road-extraction.png",
      challenge: "A rural development agency needed road network maps for regions with zero existing cartographic data. Traditional surveying would take months and cost hundreds of thousands.",
      solution: "We trained a DeepLabV3+ segmentation model on Sentinel-2 multispectral imagery to extract and classify road segments. Post-processing vectorized the raster masks into a topologically connected network graph, exported as shapefiles for GIS integration.",
      stack: ["DeepLabV3+", "Sentinel-2", "Shapefile", "NetworkX", "QGIS", "TensorRT"],
      results: [{ val: "245km", label: "Roads mapped" }, { val: "98.7%", label: "Extraction confidence" }, { val: "3 classes", label: "Road types" }] } },
  { industry: "Environment", title: "Land Cover Monitoring", challenge: "Continuous 12-class land cover classification for deforestation tracking and agricultural boundary detection.", stat1: "12", label1: "land cover classes", stat2: "5-day", label2: "monitoring cycle",
    details: { img: "/images/sentinel-land-cover.png",
      challenge: "An environmental agency needed continuous, automated land cover classification to track deforestation, agricultural expansion, and urban sprawl across a 50,000 km² region.",
      solution: "We built a multi-temporal classification pipeline using Sentinel-2 13-band spectral data with a Random Forest + CNN ensemble. The system ingests new imagery every 5 days, classifies into 12 land cover types, and flags significant changes via automated alerts.",
      stack: ["CNN Ensemble", "Random Forest", "Sentinel-2", "NDVI", "Google Earth Engine", "Dash"],
      results: [{ val: "12", label: "Land cover classes" }, { val: "5-day", label: "Monitoring cycle" }, { val: "50K km²", label: "Coverage area" }] } },
];

export type Industry = {
  name: string;
  desc: string;
  num: string;
  img: string;
};

export const industries: Industry[] = [
  { name: "Agriculture", desc: "Crop monitoring, yield prediction, and precision farming from drone and satellite imagery.", num: "01", img: "/images/sentinel-land-cover.png" },
  { name: "Retail", desc: "Customer flow, inventory intelligence, loss prevention, and checkout optimization.", num: "02", img: "/images/sol-retail.png" },
  { name: "Manufacturing", desc: "Quality inspection, defect detection, safety compliance, and process optimization.", num: "03", img: "/images/sol-manufacturing.png" },
  { name: "Logistics", desc: "Package tracking, warehouse automation, fleet management, and dock analytics.", num: "04", img: "/images/sol-inventory.png" },
  { name: "Smart Cities", desc: "Traffic management, pedestrian safety, parking, and infrastructure monitoring.", num: "05", img: "/images/sol-traffic.png" },
  { name: "Industrial", desc: "Structural integrity, predictive maintenance, safety zone enforcement, and asset tracking.", num: "06", img: "/images/sentinel-building-damage.png" },
];

export type CaseDetail = {
  img: string;
  challenge: string;
  solution: string;
  stack: string[];
  results: { val: string; label: string }[];
};

export type CaseStudy = {
  industry: string;
  title: string;
  challenge: string;
  stat: string;
  statLabel: string;
  span: number;
  details?: CaseDetail;
};

export const caseStudies: CaseStudy[] = [
  { industry: "Logistics", title: "Inventory Verification", challenge: "Manual warehouse counting consumed 40+ hours weekly with 12% error rates across 3 distribution facilities.", stat: "40hrs → 0", statLabel: "weekly labor saved", span: 7,
    details: { img: "/images/sol-inventory.png",
      challenge: "A logistics company with 3 distribution facilities was spending 40+ hours per week on manual warehouse counting, with error rates above 12%. Discrepancies caused shipping delays and inventory write-offs.",
      solution: "We deployed overhead cameras with a custom YOLOv8 counting model trained on their specific SKU types. The system performs continuous inventory verification, flags discrepancies in real-time, and integrates with their WMS via REST API.",
      stack: ["YOLOv8", "OpenCV", "FastAPI", "PostgreSQL", "Docker", "RTSP"],
      results: [{ val: "40hrs → 0", label: "Weekly labor saved" }, { val: "99.2%", label: "Counting accuracy" }, { val: "$180K", label: "Annual savings" }] } },
  { industry: "Agriculture", title: "Tree Crown Detection", challenge: "Forest surveys required expensive manual aerial analysis with limited coverage.", stat: "10,000+", statLabel: "trees mapped", span: 5,
    details: { img: "/images/sentinel-land-cover.png",
      challenge: "Forest surveys required expensive manual aerial analysis with limited coverage. A forestry company needed accurate tree counts and health assessments across 2,000 hectares.",
      solution: "We trained an instance segmentation model on high-res drone orthomosaics to detect individual tree crowns, estimate canopy area, and classify health status using NDVI spectral analysis. Results delivered as interactive GIS layers.",
      stack: ["Mask R-CNN", "Drone Imagery", "NDVI", "QGIS", "PyTorch", "Rasterio"],
      results: [{ val: "10,000+", label: "Trees mapped" }, { val: "2,000ha", label: "Area covered" }, { val: "96.8%", label: "Detection rate" }] } },
  { industry: "Retail", title: "Multi-Camera Tracking", challenge: "No unified view of customer journeys across multiple retail locations.", stat: "50+", statLabel: "camera feeds unified", span: 5,
    details: { img: "/images/sol-tracking.png",
      challenge: "A retail chain had no unified view of customer journeys across their stores. Each camera operated independently with no cross-camera identity linkage or behavioral analytics.",
      solution: "We built a multi-camera tracking system using ByteTrack for within-camera tracking and a custom Re-ID embedding model for cross-camera association. The system produces unified customer journey maps, dwell time heatmaps, and zone analytics.",
      stack: ["ByteTrack", "Re-ID CNN", "FastAPI", "Redis", "React Dashboard", "RTSP"],
      results: [{ val: "50+", label: "Camera feeds unified" }, { val: "98.1%", label: "Re-ID accuracy" }, { val: "Real-time", label: "Processing" }] } },
  { industry: "Manufacturing", title: "Defect Detection Pipeline", challenge: "Inventory discrepancies causing $2M in annual losses with no real-time visual QC.", stat: "99.4%", statLabel: "accuracy rate", span: 7,
    details: { img: "/images/sol-manufacturing.png",
      challenge: "A manufacturing plant was losing $2M annually due to undetected product defects. Manual QC inspectors could only sample 15% of output, missing critical defects on the production line.",
      solution: "We installed high-speed line-scan cameras and trained an anomaly detection model using a combination of supervised classification and unsupervised autoencoders. The system inspects 100% of output at line speed with heatmap overlay for defect localization.",
      stack: ["EfficientNet", "Autoencoder", "TensorRT", "Line-scan Cameras", "MQTT", "Grafana"],
      results: [{ val: "99.4%", label: "Accuracy rate" }, { val: "100%", label: "Inspection coverage" }, { val: "$2M", label: "Loss prevented" }] } },
  { industry: "Insurance", title: "OCR Pipeline", challenge: "Document processing bottleneck slowing claims by 5 business days.", stat: "95%", statLabel: "extraction accuracy", span: 6,
    details: { img: "/images/sol-ocr.png",
      challenge: "An insurance company's claims processing was bottlenecked by manual document review — extracting data from handwritten forms, receipts, and medical records added 5 business days to every claim.",
      solution: "We built a multi-stage OCR pipeline: document classification (CNN), layout analysis (LayoutLMv3), text extraction (PaddleOCR), and entity extraction (fine-tuned NER). Outputs structured JSON that integrates directly with their claims management system.",
      stack: ["PaddleOCR", "LayoutLMv3", "NER", "FastAPI", "AWS Lambda", "S3"],
      results: [{ val: "95%", label: "Extraction accuracy" }, { val: "5 days", label: "Faster processing" }, { val: "10K+", label: "Docs processed/month" }] } },
  { industry: "Smart Cities", title: "Traffic Intelligence", challenge: "No data-driven traffic management across busy intersections.", stat: "3×", statLabel: "faster response time", span: 6,
    details: { img: "/images/sol-traffic.png",
      challenge: "A city transport department had no data-driven traffic management. Incident detection relied on citizen reports, and signal timing was static — causing congestion and delayed emergency response.",
      solution: "We deployed CV models on existing intersection cameras for vehicle detection, speed estimation, and trajectory analysis. The system detects incidents (accidents, stalled vehicles, wrong-way drivers) in real-time and feeds data to an adaptive signal control system.",
      stack: ["YOLOv8", "DeepSORT", "Speed Estimation", "Jetson AGX", "MQTT", "Kafka"],
      results: [{ val: "3×", label: "Faster response" }, { val: "12", label: "Intersections" }, { val: "24/7", label: "Automated monitoring" }] } },
];

export const techStack = [
  { name: "PyTorch", desc: "Model training & research" },
  { name: "ONNX Runtime", desc: "Cross-platform inference" },
  { name: "TensorRT", desc: "GPU-optimized deployment" },
  { name: "OpenCV", desc: "Image processing pipeline" },
  { name: "FastAPI", desc: "Production API serving" },
  { name: "Docker + K8s", desc: "Container orchestration" },
  { name: "NVIDIA Jetson", desc: "Edge AI compute" },
  { name: "MLflow", desc: "Experiment tracking & registry" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  color1: string;
  color2: string;
};

export const testimonials: Testimonial[] = [
  { quote: "“NMRSK AI delivered a production-grade defect detection system in 6 weeks that our internal team couldn’t build in 6 months. The accuracy exceeded our best benchmarks.”", name: "Priya Sharma", role: "VP Engineering, ManuTech India", initials: "PS", color1: "#06B6D4", color2: "#0891B2" },
  { quote: "“Their satellite imagery pipeline transformed how we assess post-disaster damage. Response times dropped from days to hours — literally saving lives.”", name: "James Okonkwo", role: "Director, AfriRelief Foundation", initials: "JO", color1: "#8B5CF6", color2: "#7C3AED" },
  { quote: "“We went from zero computer vision capability to processing 50 camera feeds in real-time. Ronit’s team made it feel effortless.”", name: "Sarah Chen", role: "CTO, RetailEdge APAC", initials: "SC", color1: "#F59E0B", color2: "#D97706" },
];

export type WhyUsRow = {
  label: string;
  others: string;
  us: string;
};

export const whyUs: WhyUsRow[] = [
  { label: "Delivery", others: "Months of scoping", us: "Working prototype in 2–4 weeks" },
  { label: "Output", others: "Jupyter notebooks", us: "Production APIs + monitoring" },
  { label: "Models", others: "Off-the-shelf only", us: "Custom-trained on your data" },
  { label: "Deployment", others: "Cloud only", us: "Edge, on-prem, or cloud" },
  { label: "Support", others: "Handoff and goodbye", us: "Continuous retraining + SLA" },
  { label: "Pricing", others: "Per-seat SaaS fees", us: "Fixed project pricing, you own the IP" },
];

export type BlogPost = {
  title: string;
  excerpt: string;
  tag: string;
  date: string;
  icon: string;
};

export const blogPosts: BlogPost[] = [
  { title: "Building a Real-Time Multi-Object Tracker from Scratch", excerpt: "How we combined ByteTrack with custom Re-ID embeddings for 98%+ accuracy across 50 camera feeds.", tag: "Engineering", date: "Jun 2026", icon: "→" },
  { title: "Sentinel-2 for Building Damage: A Practical Guide", excerpt: "Lessons from classifying 2,800+ structures post-earthquake using SAR coherence and optical change detection.", tag: "Remote Sensing", date: "May 2026", icon: "◎" },
  { title: "Why Your CV POC Failed (And How to Fix It)", excerpt: "The 5 most common failure modes we see when companies try to productionize computer vision.", tag: "Strategy", date: "Apr 2026", icon: "!" },
];

export type Faq = {
  q: string;
  a: string;
};

export const faqs: Faq[] = [
  { q: "How long does a typical engagement take?", a: "Most projects deliver a working prototype in 2–4 weeks, with production deployment in 6–12 weeks depending on complexity and data readiness." },
  { q: "Do we need to share our data?", a: "We work under strict NDAs. For sensitive data, we can deploy on your infrastructure so data never leaves your environment. We also support federated and synthetic data approaches." },
  { q: "What happens after deployment?", a: "We offer ongoing support packages including model retraining, drift monitoring, performance dashboards, and SLA-backed uptime guarantees." },
  { q: "Can you work with our existing camera/sensor infrastructure?", a: "Yes. We integrate with any IP camera, RTSP feed, drone payload, or satellite data source. No hardware replacement needed." },
  { q: "How is pricing structured?", a: "Fixed project pricing for defined scopes. No per-seat fees, no usage surprises. You own the models and IP at the end of every engagement." },
];

export type HeroScene = {
  img: string;
  tab: string;
  headline: [string, string];
  sub: string;
  desc: string;
  icon: string;
  card: {
    title: string;
    value: string;
    spark: number[];
    confidence: string;
    delta: string;
    rows: { color: string; label: string; value: string }[];
    legend: { color: string; label: string; dash?: boolean }[];
  };
};

export const heroScenes: HeroScene[] = [
  { img: "/images/hero/agriculture.png", tab: "Agriculture",
    headline: ["Agriculture", "Intelligence"], sub: "for Canopy Analysis.",
    desc: "AI-powered tree crown detection, crop monitoring, and health classification from aerial and satellite imagery.",
    icon: "M12 22V12M8 18l4-6 4 6M6 22l6-10 6 10",
    card: { title: "Detected Trees", value: "324",
      spark: [40, 65, 45, 80, 60, 95, 75, 100, 85, 90], confidence: "98.6%", delta: "↑ 1.7%",
      rows: [{ color: "#22c55e", label: "Healthy", value: "311" }, { color: "#f59e0b", label: "Diseased", value: "13" }],
      legend: [{ color: "#22c55e", label: "Detected" }, { color: "rgba(6,182,212,0.5)", label: "Uncertain", dash: true }, { color: "#f59e0b", label: "Diseased" }] } },
  { img: "/images/hero/logistics.png", tab: "Logistics",
    headline: ["Logistics", "Intelligence"], sub: "for Warehouse Operations.",
    desc: "Real-time object detection, counting, and tracking across warehouse and distribution environments.",
    icon: "M3 8l9-5 9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v9",
    card: { title: "Objects Detected", value: "847",
      spark: [30, 55, 70, 65, 85, 75, 90, 95, 80, 88], confidence: "99.2%", delta: "↑ 0.8%",
      rows: [{ color: "#22c55e", label: "Workers", value: "12" }, { color: "#06B6D4", label: "Forklifts", value: "8" }],
      legend: [{ color: "#22c55e", label: "Personnel" }, { color: "#06B6D4", label: "Vehicles" }, { color: "#f59e0b", label: "Pallets" }] } },
  { img: "/images/hero/satellite.png", tab: "Satellite",
    headline: ["Satellite", "Intelligence"], sub: "for Object Detection.",
    desc: "High-resolution satellite imagery analysis for defense, infrastructure, and environmental monitoring.",
    icon: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v4M12 18v4M2 12h4M18 12h4",
    card: { title: "Detected Objects", value: "32",
      spark: [20, 35, 50, 45, 70, 60, 80, 75, 85, 90], confidence: "99.1%", delta: "↑ 2.3%",
      rows: [{ color: "#22c55e", label: "Civilian", value: "24" }, { color: "#f59e0b", label: "Military", value: "8" }],
      legend: [{ color: "#22c55e", label: "Aircraft" }, { color: "#06B6D4", label: "Vessels" }, { color: "#f59e0b", label: "Structures" }] } },
  { img: "/images/hero/defect.png", tab: "Manufacturing",
    headline: ["Manufacturing", "Intelligence"], sub: "for Quality Control.",
    desc: "Automated defect detection and quality inspection on production lines at full speed.",
    icon: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
    card: { title: "Defects Found", value: "47",
      spark: [90, 85, 70, 60, 45, 50, 35, 30, 25, 20], confidence: "99.4%", delta: "↑ 1.2%",
      rows: [{ color: "#ef4444", label: "Critical", value: "3" }, { color: "#f59e0b", label: "Minor", value: "44" }],
      legend: [{ color: "#ef4444", label: "Critical" }, { color: "#f59e0b", label: "Minor" }, { color: "#22c55e", label: "Passed" }] } },
  { img: "/images/hero/traffic.png", tab: "Traffic",
    headline: ["Traffic", "Intelligence"], sub: "for Urban Mobility.",
    desc: "Vehicle and pedestrian tracking, speed estimation, and incident detection across camera feeds.",
    icon: "M19 17H5V9l2-4h10l2 4v8zM7 17v2M17 17v2M7 13h2M15 13h2",
    card: { title: "Vehicles Tracked", value: "186",
      spark: [45, 60, 55, 75, 80, 70, 90, 85, 95, 88], confidence: "97.8%", delta: "↑ 0.5%",
      rows: [{ color: "#06B6D4", label: "Pedestrians", value: "43" }, { color: "#f59e0b", label: "Violations", value: "7" }],
      legend: [{ color: "#06B6D4", label: "Cars" }, { color: "#22c55e", label: "Buses" }, { color: "#f59e0b", label: "Trucks" }] } },
  { img: "/images/hero/Ocr.png", tab: "Document AI",
    headline: ["Document", "Intelligence"], sub: "for Data Extraction.",
    desc: "Automated document processing, OCR, and structured data extraction from invoices and forms.",
    icon: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 2v6h6M8 13h8M8 17h8M8 9h2",
    card: { title: "Fields Extracted", value: "28",
      spark: [50, 65, 70, 80, 75, 85, 90, 88, 92, 95], confidence: "99.7%", delta: "↑ 0.3%",
      rows: [{ color: "#22c55e", label: "Invoices", value: "156" }, { color: "#06B6D4", label: "Processing", value: "2.3s" }],
      legend: [{ color: "#22c55e", label: "Text" }, { color: "#06B6D4", label: "Numbers" }, { color: "#f59e0b", label: "Dates" }] } },
];

export const navLinks = [
  { href: "#solutions", label: "Solutions" },
  { href: "#sentinel", label: "Satellite AI" },
  { href: "#cases", label: "Case Studies" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export const skillGrid = [
  { title: "Detection & Tracking", desc: "YOLO, DETR, ByteTrack, DeepSORT" },
  { title: "Vision Language Models", desc: "Multimodal AI for visual reasoning" },
  { title: "Edge Deployment", desc: "ONNX, TensorRT, Jetson" },
  { title: "MLOps & Pipelines", desc: "Full lifecycle management" },
];

export const processSteps = [
  { num: "01", title: "Discovery", desc: "Audit your visual data, infrastructure, and goals to scope the right system." },
  { num: "02", title: "Prototype", desc: "Working proof-of-concept in 2–4 weeks on your actual data." },
  { num: "03", title: "Deploy", desc: "Production pipeline with monitoring, edge optimization, and APIs." },
  { num: "04", title: "Scale", desc: "Continuous retraining, drift detection, and expansion to new use cases." },
];

export const footerLinks = {
  solutions: ["Object Detection", "Multi-Object Tracking", "OCR & Documents", "Sentinel Platform"],
  company: ["About", "Case Studies", "Blog", "Careers"],
  legal: ["Privacy Policy", "Terms of Service", "Security"],
};
