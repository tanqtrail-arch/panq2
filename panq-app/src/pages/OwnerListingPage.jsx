import { PageHero, Section, StatGrid } from '../components/ui'

export function OwnerListingPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="8. 出品管理" title="店舗の出品状況をまとめて確認" description="バッグの公開状況、残数、受け取り時間、掲載中の見え方を一画面で管理できる出品管理ページです。" ctaLabel="実績を見る" ctaTo="/owner-stats" />
        <Section title="掲載中のバッグ">
          <div className="list-stack">
            <div className="list-row"><strong>しっとり朝パンセット</strong><span>公開中 / 残り5</span></div>
            <div className="list-row"><strong>午後のやさしいパン箱</strong><span>公開中 / 残り8</span></div>
            <div className="list-row"><strong>週末ブランチバッグ</strong><span>準備中 / 16:00公開</span></div>
          </div>
        </Section>
      </div>
      <div>
        <Section title="管理サマリー">
          <StatGrid items={[
            { label: '掲載中', value: '3', note: '本日' },
            { label: '予約済み', value: '21', note: '全バッグ合計' },
            { label: '来店予定', value: '18', note: '18:00以降' },
            { label: '平均評価', value: '4.8', note: '30日' },
          ]} />
        </Section>
      </div>
    </div>
  )
}
