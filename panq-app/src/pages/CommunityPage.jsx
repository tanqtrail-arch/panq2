import { PageHero, Section, Timeline } from '../components/ui'

export function CommunityPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="6. みんなのPanQ" title="みんなのおすすめを見つける" description="購入後の感想、朝の食卓、店ごとの人気パンが流れるコミュニティ画面です。" ctaLabel="PanQ! Momentへ" ctaTo="/moment" />
        <Section title="最新の投稿">
          <Timeline items={[
            { title: '食パンがふわふわでした', time: '2分前', detail: '中央店の朝パンセットを家族で楽しみました。' },
            { title: 'ロールパンが便利', time: '18分前', detail: '冷凍しても食感がよく、朝食に使いやすいです。' },
            { title: '受け取りがスムーズ', time: '1時間前', detail: '注文番号を見せるだけで受け取れました。' },
          ]} />
        </Section>
      </div>
      <div>
        <Section title="コミュニティの注目タグ">
          <div className="chip-row">
            <span className="chip">朝ごはん</span>
            <span className="chip">家族でシェア</span>
            <span className="chip">食パン好き</span>
            <span className="chip">店主おすすめ</span>
          </div>
        </Section>
      </div>
    </div>
  )
}
