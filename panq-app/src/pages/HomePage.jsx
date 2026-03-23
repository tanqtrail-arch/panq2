import { Link } from 'react-router-dom'
import { BreadCard, PageHero, Section, StatGrid, Timeline } from '../components/ui'

export function HomePage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="PanQ Home" title="今日はどのパンにする？" description="近くのお店の990円バッグを見比べながら、焼きたての雰囲気をそのまま楽しめるホーム画面です。" ctaLabel="詳細を見る" />
        <Section title="おすすめの990円バッグ" action="本日の更新">
          <div className="bread-grid">
            <BreadCard name="しっとり朝パンセット" subtitle="PanQ Bakery 中央店" price="¥990" badge="人気" stat="残り 5" />
            <BreadCard name="もっちり食パン便" subtitle="丘のうえベーカリー" price="¥990" badge="新着" stat="残り 3" />
            <BreadCard name="やさしい甘さの菓子パン箱" subtitle="みなと通りパン工房" price="¥990" badge="注目" stat="残り 8" />
          </div>
        </Section>
      </div>
      <div>
        <Section title="今日のPanQ!指標">
          <StatGrid items={[
            { label: '受け取り予定', value: '24件', note: '18:00まで' },
            { label: 'お気に入り', value: '12店', note: 'よく見るお店' },
            { label: 'レビュー平均', value: '4.8', note: '今週の評価' },
            { label: '応援メモ', value: '3.9円', note: 'こどもスペースへ' },
          ]} />
        </Section>
        <Section title="クイック移動">
          <div className="chip-row">
            <Link className="primary-btn" to="/search">さがす</Link>
            <Link className="primary-btn" to="/checkout">購入確認</Link>
            <Link className="primary-btn" to="/community">みんなのPanQ</Link>
          </div>
        </Section>
        <Section title="本日の流れ">
          <Timeline items={[
            { title: '12:00 バッグ公開', time: '12:00', detail: '近くのお店の新しいパンバッグが並びます。' },
            { title: '15:00 人気順更新', time: '15:00', detail: '保存数と評価から見つけやすく整理します。' },
            { title: '18:00 受け取り開始', time: '18:00', detail: '注文後の受け取り確認ページにそのまま進めます。' },
          ]} />
        </Section>
      </div>
    </div>
  )
}
