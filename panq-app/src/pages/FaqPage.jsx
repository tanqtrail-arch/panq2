import { PageHero, Section } from '../components/ui'

export function FaqPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="5. ヘルプ & FAQ" title="困ったときの確認ページ" description="受け取り時間、注文変更、支払い、アカウント設定などのよくある質問を整理した最終版です。" ctaLabel="問い合わせ前に確認" ctaTo="/orders" />
        <Section title="よくある質問">
          <div className="list-stack">
            <div className="list-row"><strong>受け取り時間に遅れそうです</strong><span>店舗へ連絡できる案内を表示</span></div>
            <div className="list-row"><strong>注文内容を確認したいです</strong><span>注文管理から確認できます</span></div>
            <div className="list-row"><strong>評価はどこから書けますか</strong><span>受取確認後に評価ページへ移動できます</span></div>
          </div>
        </Section>
      </div>
      <div>
        <Section title="サポート窓口">
          <div className="list-stack">
            <div className="list-row"><strong>チャット</strong><span>9:00〜20:00</span></div>
            <div className="list-row"><strong>メール</strong><span>support@panq.jp</span></div>
            <div className="list-row"><strong>返信目安</strong><span>当日中</span></div>
          </div>
        </Section>
      </div>
    </div>
  )
}
