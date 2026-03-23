import { PageHero, Section, StatGrid } from '../components/ui'

export function RatingPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="10. 福袋の評価" title="購入後の満足度を記録" description="星評価とコメント、次に買いたい理由、パンのやわらかさやボリューム感をまとめて確認できる評価画面です。" ctaLabel="みんなのPanQへ" ctaTo="/community" />
        <Section title="コメント例">
          <div className="list-stack">
            <div className="list-row"><strong>5.0</strong><span>食パンがやわらかくて朝にぴったりでした。</span></div>
            <div className="list-row"><strong>4.8</strong><span>ロールパンの数が多く、家族で分けやすかったです。</span></div>
            <div className="list-row"><strong>4.9</strong><span>受け取りも早く、また買いたいと思いました。</span></div>
          </div>
        </Section>
      </div>
      <div>
        <Section title="評価サマリー">
          <StatGrid items={[
            { label: '平均', value: '4.9', note: '218件' },
            { label: 'やわらかさ', value: '4.8', note: '食感の満足度' },
            { label: 'ボリューム', value: '4.7', note: '十分な量' },
            { label: '再購入意向', value: '96%', note: 'また買いたい' },
          ]} />
        </Section>
      </div>
    </div>
  )
}
