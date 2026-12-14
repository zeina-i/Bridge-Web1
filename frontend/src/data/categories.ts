export type FilterTab = "all" | "tech" | "vocational" | "business";

export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  group: FilterTab;
  accentColor: "purple" | "pink" | "cyan";
  icon: string;
}

export const categories: CategoryItem[] = [
  {
    id: "it",
    title: "تقنية المعلومات والبرمجة",
    description:
      "تطوير البرمجيات، الذكاء الاصطناعي، الأمن السيبراني والحوسبة السحابية.",
    group: "tech",
    accentColor: "purple",
    icon: ">_",
  },
  {
    id: "crafts",
    title: "الحرف والمهن الفنية",
    description:
      "النجارة الدقيقة، التركيبات الكهربائية، اللحام الصناعي والأنظمة الميكانيكية.",
    group: "vocational",
    accentColor: "pink",
    icon: "🛠️",
  },
  {
    id: "business",
    title: "إدارة الأعمال والتسويق",
    description:
      "إدارة المنتجات، التسويق الرقمي، المحاسبة، وتطوير المشاريع الناشئة.",
    group: "business",
    accentColor: "cyan",
    icon: "📈",
  },
  {
    id: "health",
    title: "الرعاية الصحية والطب",
    description:
      "التمريض، الصيدلة السريرية، تقنيات المختبرات والمساعدات الطبية المعتمدة.",
    group: "tech",
    accentColor: "purple",
    icon: "➕",
  },
  {
    id: "design",
    title: "التصميم والفنون الإبداعية",
    description:
      "تصميم واجهات المستخدم UI/UX، الهوية البصرية، والإنتاج المرئي الرقمي.",
    group: "business",
    accentColor: "pink",
    icon: "🎨",
  },
  {
    id: "logistics",
    title: "الخدمات اللوجستية والنقل",
    description:
      "سلاسل الإمداد، إدارة المستودعات، الشحن وعمليات التوزيع الذكية.",
    group: "vocational",
    accentColor: "cyan",
    icon: "🚚",
  },
];
