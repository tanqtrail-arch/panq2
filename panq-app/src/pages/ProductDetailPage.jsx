import { Link } from 'react-router-dom'
import { BreadCard, PageHero, Section, StatGrid } from '../components/ui'

export function ProductDetailPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="1. 福袋の詳細" title="990円バッグの中身をチェック" description="人気の食パン、やわらかロール、店主おすすめのパンをまとめた定番セット。受け取り時間や評価もこの画面から確認できます。" ctaLabel="購入確認へ" ctaTo="/checkout" />
        <Section title="セット内容">
          <div className="bread-grid">
            <BreadCard name="角食パン" subtitle="朝食に使いやすい定番" price="1斤相当" />
            <BreadCard name="塩バターロール" subtitle="4個入りの人気パン" price="4個" />
            <BreadCard name="やさしい甘さのパン" subtitle="日替わりで1〜2点" price="お楽しみ" />
          </div>
        </Section>
        <Section title="受け取りについて">
          <div className="list-stack">
            <div className="list-row"><strong>受け取り時間</strong><span>18:00〜19:30</span></div>
            <div className="list-row"><strong>受け取り場所</strong><span>PanQ Bakery 中央店</span></div>
            <div className="list-row"><strong>数量</strong><span>残り 5 バッグ</span></div>
          </div>
        </Section>
      </div>
      <div>
        <Section title="このバッグの見どころ">
          <StatGrid items={[
            { label: '価格', value: '¥990', note: '税込' },
            { label: '満足度', value: '4.9', note: '218件の評価' },
            { label: '保存数', value: '1,284', note: '今週 +92' },
            { label: '寄付', value: '3.9円', note: 'こどもスペースへ' },
          ]} />
        </Section>
        <Section title="購入アクション">
          <div className="list-stack">
            <Link className="primary-btn" to="/checkout">購入確認へ進む</Link>
            <Link className="primary-btn" to="/rating">評価を見る</Link>
            <Link className="primary-btn" to="/community">みんなの感想</Link>
          </div>
        </Section>
      </div>
    </div>
  )
}
