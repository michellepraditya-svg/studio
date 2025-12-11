import { BottomNav } from "@/components/BottomNav";
import { PageWrapper } from "@/components/PageWrapper";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageWrapper>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {children}
      </div>
      <BottomNav />
    </PageWrapper>
  );
}
