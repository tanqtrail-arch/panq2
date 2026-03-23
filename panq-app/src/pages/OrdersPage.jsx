import { PageHero, Section, Timeline } from '../components/ui'

export function OrdersPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="注文管理" title="いまの注文状況をひと目で確認" description="準備中、受け取り待ち、完了済みを整理しながら、各注文の詳細や評価導線まで確認できる注文管理ページです。" ctaLabel="受取確認へ" ctaTo="/pickup-confirmation" />
        <Section title="進行中の注文">
          <div className="list-stack">
            <div className="list-row"><strong>PQ-990-1834</strong><span>本日 18:00〜19:30 受け取り</span></div>
            <div className="list-row"><strong>PQ-990-1811</strong><span>明日 17:30〜19:00 受け取り</span></div>
          </div>
        </Section>
      </div>
      <div>
        <Section title="注文タイムライン">
          <Timeline items={[
            { title: '注文確定', time: '完了', detail: 'カード決済が完了しています。' },
            { title: 'お店で準備中', time: '進行中', detail: 'お渡しに向けてバッグを用意しています。' },
            { title: '受け取り後に評価', time: '次', detail: '受取確認後に星評価とコメントを投稿できます。' },
          ]} />
        </Section>
      </div>
    </div>
  )
}
