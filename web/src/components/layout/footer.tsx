import Link from "next/link";
import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-bold">WELL DONE</span>
            </div>
            <p className="text-sm text-muted-foreground">
              讓求職者遠離地雷公司的匿名評價平台
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-3">功能</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/search" className="hover:text-foreground">公司搜尋</Link></li>
              <li><Link href="/ranking" className="hover:text-foreground">地雷排行</Link></li>
              <li><Link href="/resume" className="hover:text-foreground">AI 履歷助理</Link></li>
              <li><Link href="/portfolio" className="hover:text-foreground">作品集</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">資源</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">避雷攻略</Link></li>
              <li><Link href="#" className="hover:text-foreground">面試經驗</Link></li>
              <li><Link href="#" className="hover:text-foreground">薪資行情</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">關於</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">關於我們</Link></li>
              <li><Link href="#" className="hover:text-foreground">服務條款</Link></li>
              <li><Link href="#" className="hover:text-foreground">隱私政策</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          © 2026 WELL DONE. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
