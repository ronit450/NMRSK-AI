export type SolutionCard = {
  title: string;
  sub: string;
  img: string;
  tags: string[];
};

export const solutionCards: SolutionCard[] = [
  { title: "Inventory Automation", sub: "Real-time counting · 247 items detected", img: "/images/sol-inventory.png", tags: ["YOLO", "Counting", "99.2%"] },
  { title: "Traffic Analytics", sub: "Vehicle tracking · Speed estimation", img: "/images/sol-traffic.png", tags: ["ByteTrack", "Flow Analysis", "Re-ID"] },
  { title: "Manufacturing QC", sub: "Defect detection · 1,245 inspected", img: "/images/sol-manufacturing.png", tags: ["Anomaly", "Heatmaps", "99.5%"] },
  { title: "OCR & Document AI", sub: "Data extraction · 0.42s processing", img: "/images/sol-ocr.png", tags: ["PaddleOCR", "LayoutLM", "99.3%"] },
  { title: "Retail Intelligence", sub: "Shelf analytics · Stock monitoring", img: "/images/sol-retail.png", tags: ["Planogram", "Compliance", "96.4%"] },
  { title: "Multi-Object Tracking", sub: "67 objects · 98.1% accuracy", img: "/images/sol-tracking.png", tags: ["DeepSORT", "Re-ID", "Trajectories"] },
];

export type SentinelCard = {
  name: string;
  sub: string;
  img: string;
};

export const sentinelCards: SentinelCard[] = [
  { name: "Object Detection", sub: "70cm Imagery · 99.1% Confidence", img: "/images/sentinel-object-detection.png" },
  { name: "Change Detection", sub: "Sentinel-2 Multi-temporal", img: "/images/sentinel-change-detection.png" },
  { name: "Building Damage", sub: "Post-Disaster Analysis", img: "/images/sentinel-building-damage.png" },
  { name: "Aircraft Detection", sub: "Airport Monitoring · 64 Objects", img: "/images/sentinel-aircraft-detection.png" },
  { name: "Road Extraction", sub: "Network Analysis · 245km", img: "/images/sentinel-road-extraction.png" },
  { name: "Land Cover", sub: "Multi-Class Segmentation", img: "/images/sentinel-land-cover.png" },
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
};

export const sentinelCases: SentinelCase[] = [
  { industry: "Defense", title: "Aircraft Detection Pipeline", challenge: "Automated detection and counting of military and civilian aircraft across airfields using Sentinel-2 70m optical imagery.", stat1: "99.1%", label1: "detection accuracy", stat2: "32", label2: "objects per scene" },
  { industry: "Disaster Response", title: "Building Damage Assessment", challenge: "Post-earthquake damage classification across 2,800+ buildings using pre/post Sentinel imagery and SAR coherence analysis.", stat1: "2,843", label1: "buildings classified", stat2: "< 6hrs", label2: "from event to report" },
  { industry: "Infrastructure", title: "Road Network Extraction", challenge: "Extracted and classified 245km of road network from Sentinel data for rural planning where no maps existed.", stat1: "245km", label1: "roads mapped", stat2: "98.7%", label2: "extraction confidence" },
  { industry: "Environment", title: "Land Cover Monitoring", challenge: "Continuous 12-class land cover classification for deforestation tracking and agricultural boundary detection.", stat1: "12", label1: "land cover classes", stat2: "5-day", label2: "monitoring cycle" },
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

export type CaseStudy = {
  industry: string;
  title: string;
  challenge: string;
  stat: string;
  statLabel: string;
  span: number;
};

export const caseStudies: CaseStudy[] = [
  { industry: "Logistics", title: "Inventory Verification", challenge: "Manual warehouse counting consumed 40+ hours weekly with 12% error rates across 3 distribution facilities.", stat: "40hrs → 0", statLabel: "weekly labor saved", span: 7 },
  { industry: "Agriculture", title: "Tree Crown Detection", challenge: "Forest surveys required expensive manual aerial analysis with limited coverage.", stat: "10,000+", statLabel: "trees mapped", span: 5 },
  { industry: "Retail", title: "Multi-Camera Tracking", challenge: "No unified view of customer journeys across multiple retail locations.", stat: "50+", statLabel: "camera feeds unified", span: 5 },
  { industry: "Manufacturing", title: "Defect Detection Pipeline", challenge: "Inventory discrepancies causing $2M in annual losses with no real-time visual QC.", stat: "99.4%", statLabel: "accuracy rate", span: 7 },
  { industry: "Insurance", title: "OCR Pipeline", challenge: "Document processing bottleneck slowing claims by 5 business days.", stat: "95%", statLabel: "extraction accuracy", span: 6 },
  { industry: "Smart Cities", title: "Traffic Intelligence", challenge: "No data-driven traffic management across busy intersections.", stat: "3×", statLabel: "faster response time", span: 6 },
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

export const trustLogos = ["AgriVision Co", "UrbanFlow", "RetailEdge", "ManuTech", "LogiSense"];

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

export const heroStats = [
  { value: "50+", label: "CV Models Deployed" },
  { value: "10M+", label: "Frames Processed Daily" },
  { value: "99.4%", label: "Detection Accuracy" },
  { value: "6", label: "Industries Served" },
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
