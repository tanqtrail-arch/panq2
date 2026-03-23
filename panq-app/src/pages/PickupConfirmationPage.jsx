import { Link } from 'react-router-dom'
import { PageHero, Section, Timeline } from '../components/ui'

export function PickupConfirmationPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="3. 受取確認" title="受け取りの準備はこれで完了" description="注文番号、来店時間、店頭での流れがひと目でわかる共通ナビ統一版の受取確認ページです。" ctaLabel="注文管理へ" ctaTo="/orders" />
        <Section title="受け取り情報">
          <div className="list-stack">
            <div className="list-row"><strong>注文番号</strong><span>PQ-990-1834</span></div>
            <div className="list-row"><strong>お店</strong><span>PanQ Bakery 中央店</span></div>
            <div className="list-row"><strong>時間</strong><span>本日 18:00〜19:30</span></div>
          </div>
        </Section>
      </div>
      <div>
        <Section title="来店までの流れ">
          <Timeline items={[
            { title: '到着したら番号を見せる', time: 'STEP 1', detail: 'レジで注文番号を提示してください。' },
            { title: 'バッグを受け取る', time: 'STEP 2', detail: 'スタッフが内容を確認してお渡しします。' },
            { title: 'あとで感想を投稿', time: 'STEP 3', detail: '評価ページから星とコメントを残せます。' },
          ]} />
        </Section>
        <Section title="関連ページ">
          <div className="list-stack">
            <Link className="primary-btn" to="/rating">評価を書く</Link>
            <Link className="primary-btn" to="/orders">注文管理を見る</Link>
          </div>
        </Section>
      </div>
    </div>
  )
}
