import { PageHero, Section, StatGrid } from '../components/ui'

export function MyPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="マイページ" title="注文・保存・プロフィールを一括管理" description="最近の注文、保存したお店、投稿したPanQ! Moment、通知設定をまとめた統合版マイページです。" ctaLabel="注文管理へ" ctaTo="/orders" />
        <Section title="保存したお店">
          <div className="list-stack">
            <div className="list-row"><strong>PanQ Bakery 中央店</strong><span>最新バッグあり</span></div>
            <div className="list-row"><strong>丘のうえベーカリー</strong><span>今夜 18:30 受け取り</span></div>
            <div className="list-row"><strong>みなと通りパン工房</strong><span>新着通知ON</span></div>
          </div>
        </Section>
      </div>
      <div>
        <Section title="アカウント情報">
          <StatGrid items={[
            { label: '注文回数', value: '36', note: 'これまでの合計' },
            { label: '保存店舗', value: '12', note: 'よく見るお店' },
            { label: '投稿数', value: '18', note: 'PanQ! Moment' },
            { label: '通知', value: 'ON', note: '受け取り前にお知らせ' },
          ]} />
        </Section>
      </div>
    </div>
  )
}
