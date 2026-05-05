export interface Workspace {
  id: number;
  name: string;
  dotColors: [string, string, string];
  publications: number;
  score: number;
  trend: number[];
  createdBy: string;
}

export const WORKSPACES: Workspace[] = [
  { id: 1,  name: 'Oncology',              dotColors: ['#4338CA','#6366F1','#818CF8'], publications: 142, score: 1245, trend: [900,980,1020,960,1100,1080,1200,1245], createdBy: 'Chris Jones' },
  { id: 2,  name: 'Vemurafenib',           dotColors: ['#7C3AED','#A78BFA','#8B5CF6'], publications: 89,  score: 978,  trend: [700,780,820,760,850,820,940,978],  createdBy: 'Chris Jones' },
  { id: 3,  name: 'Lenalidomide',          dotColors: ['#DB2777','#F472B6','#EC4899'], publications: 67,  score: 834,  trend: [600,680,720,660,780,760,810,834],  createdBy: 'Sarah Kim'   },
  { id: 4,  name: 'Cardiovascular',        dotColors: ['#059669','#34D399','#10B981'], publications: 203, score: 1567, trend: [1200,1280,1320,1260,1400,1380,1520,1567], createdBy: 'Chris Jones' },
  { id: 5,  name: 'Lung cancer',           dotColors: ['#DC2626','#F87171','#EF4444'], publications: 178, score: 1102, trend: [800,880,920,860,1000,980,1060,1102], createdBy: 'Marcus Hill' },
  { id: 6,  name: 'Breast cancer',         dotColors: ['#D97706','#FBBF24','#F59E0B'], publications: 134, score: 1398, trend: [1000,1080,1120,1060,1200,1180,1360,1398], createdBy: 'Sarah Kim' },
  { id: 7,  name: 'Immunotherapy',         dotColors: ['#0891B2','#38BDF8','#0EA5E9'], publications: 256, score: 1782, trend: [1400,1480,1520,1460,1600,1580,1740,1782], createdBy: 'Chris Jones' },
  { id: 8,  name: 'Pembrolizumab',         dotColors: ['#4338CA','#818CF8','#6366F1'], publications: 198, score: 1654, trend: [1300,1380,1420,1360,1500,1480,1620,1654], createdBy: 'Marcus Hill' },
  { id: 9,  name: 'Nivolumab',             dotColors: ['#7C3AED','#8B5CF6','#A78BFA'], publications: 167, score: 1423, trend: [1100,1180,1220,1160,1300,1280,1400,1423], createdBy: 'Sarah Kim'  },
  { id: 10, name: 'Atezolizumab',          dotColors: ['#059669','#10B981','#34D399'], publications: 112, score: 987,  trend: [700,780,820,760,880,860,960,987],  createdBy: 'Chris Jones' },
  { id: 11, name: 'Renal cell carcinoma',  dotColors: ['#DC2626','#EF4444','#F87171'], publications: 95,  score: 876,  trend: [600,680,720,660,780,760,850,876],  createdBy: 'Marcus Hill' },
  { id: 12, name: 'Melanoma',              dotColors: ['#D97706','#F59E0B','#FBBF24'], publications: 143, score: 1234, trend: [900,980,1020,960,1100,1080,1210,1234], createdBy: 'Sarah Kim' },
  { id: 13, name: 'Bladder cancer',        dotColors: ['#0891B2','#0EA5E9','#38BDF8'], publications: 78,  score: 765,  trend: [500,580,620,560,680,660,740,765],  createdBy: 'Chris Jones' },
  { id: 14, name: 'Colorectal cancer',     dotColors: ['#4338CA','#6366F1','#A5B4FC'], publications: 189, score: 1543, trend: [1200,1280,1320,1260,1400,1380,1520,1543], createdBy: 'Marcus Hill' },
  { id: 15, name: 'Pancreatic cancer',     dotColors: ['#7C3AED','#A78BFA','#C4B5FD'], publications: 56,  score: 654,  trend: [400,480,520,460,580,560,630,654],  createdBy: 'Sarah Kim'  },
  { id: 16, name: 'Prostate cancer',       dotColors: ['#059669','#34D399','#6EE7B7'], publications: 223, score: 1876, trend: [1500,1580,1620,1560,1700,1680,1840,1876], createdBy: 'Chris Jones' },
  { id: 17, name: 'Ovarian cancer',        dotColors: ['#DC2626','#F87171','#FCA5A5'], publications: 87,  score: 823,  trend: [600,680,720,660,780,760,800,823],  createdBy: 'Marcus Hill' },
  { id: 18, name: 'Lymphoma',              dotColors: ['#D97706','#FBBF24','#FDE68A'], publications: 134, score: 1187, trend: [900,980,1020,960,1100,1080,1160,1187], createdBy: 'Sarah Kim' },
  { id: 19, name: 'Leukaemia',             dotColors: ['#0891B2','#38BDF8','#7DD3FC'], publications: 167, score: 1432, trend: [1100,1180,1220,1160,1300,1280,1400,1432], createdBy: 'Chris Jones' },
  { id: 20, name: 'Myeloma',               dotColors: ['#4338CA','#818CF8','#C7D2FE'], publications: 98,  score: 934,  trend: [700,780,820,760,880,860,910,934],  createdBy: 'Marcus Hill' },
  { id: 21, name: 'Glioblastoma',          dotColors: ['#7C3AED','#C4B5FD','#8B5CF6'], publications: 45,  score: 567,  trend: [300,380,420,360,480,460,540,567],  createdBy: 'Sarah Kim'  },
  { id: 22, name: 'Hepatocellular',        dotColors: ['#059669','#6EE7B7','#10B981'], publications: 112, score: 1043, trend: [800,880,920,860,980,960,1020,1043], createdBy: 'Chris Jones' },
  { id: 23, name: 'Gastric cancer',        dotColors: ['#DC2626','#FCA5A5','#EF4444'], publications: 89,  score: 876,  trend: [600,680,720,660,780,760,850,876],  createdBy: 'Marcus Hill' },
  { id: 24, name: 'Cervical cancer',       dotColors: ['#D97706','#FDE68A','#F59E0B'], publications: 67,  score: 734,  trend: [500,580,620,560,680,660,710,734],  createdBy: 'Sarah Kim'  },
  { id: 25, name: 'Endometrial cancer',    dotColors: ['#0891B2','#7DD3FC','#0EA5E9'], publications: 54,  score: 612,  trend: [400,480,520,460,580,560,590,612],  createdBy: 'Chris Jones' },
  { id: 26, name: 'Head & neck cancer',    dotColors: ['#4338CA','#C7D2FE','#6366F1'], publications: 143, score: 1298, trend: [1000,1080,1120,1060,1200,1180,1270,1298], createdBy: 'Marcus Hill' },
  { id: 27, name: 'Thyroid cancer',        dotColors: ['#7C3AED','#DDD6FE','#A78BFA'], publications: 76,  score: 789,  trend: [500,580,620,560,700,680,760,789],  createdBy: 'Sarah Kim'  },
  { id: 28, name: 'Sarcoma',               dotColors: ['#059669','#A7F3D0','#34D399'], publications: 43,  score: 534,  trend: [300,380,420,360,480,460,510,534],  createdBy: 'Chris Jones' },
  { id: 29, name: 'Mesothelioma',          dotColors: ['#DC2626','#FECACA','#F87171'], publications: 38,  score: 487,  trend: [300,380,420,360,460,440,470,487],  createdBy: 'Marcus Hill' },
  { id: 30, name: 'Neuroblastoma',         dotColors: ['#D97706','#FEF3C7','#FBBF24'], publications: 29,  score: 423,  trend: [200,280,320,260,380,360,400,423],  createdBy: 'Sarah Kim'  },
];

export const VISIBLE_COUNT = 6;
