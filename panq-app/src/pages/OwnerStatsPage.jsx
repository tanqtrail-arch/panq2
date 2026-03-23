import { PageHero, Section, StatGrid } from '../components/ui'

export function OwnerStatsPage() {
  const bars = [
    ['食パンセット', 92],
    ['ロールパンセット', 78],
    ['菓子パンセット', 65],
  ]
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="9. うちのじっせき" title="お店の人気傾向をわかりやすく" description="販売数、満足度、繰り返し注文、時間帯ごとの動きを確認できる店舗向け実績画面です。" ctaLabel="出品管理へ" ctaTo="/owner-listing" />
        <Section title="人気バッグの動き">
          <div className="list-stack">
            {bars.map(([label, value]) => (
              <div key={label}>
                <div className="row-between"><strong>{label}</strong><span>{value}%</span></div>
                <div className="metric-bar"><span style={{ width: `${value}%` }} /></div>
              </div>
            ))}
          </div>
        </Section>
      </div>
      <div>
        <Section title="主要指標">
          <StatGrid items={[
            { label: '今月の販売', value: '482', note: 'バッグ' },
            { label: 'リピート率', value: '61%', note: '前月比 +8%' },
            { label: '平均評価', value: '4.8', note: 'コメント 164件' },
            { label: '保存数', value: '2,430', note: '今月' },
          ]} />
        </Section>
      </div>
    </div>
  )
}
