import { BreadCard, PageHero, Section } from '../components/ui'

export function SearchPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="さがす" title="条件をしぼってパンを探す" description="駅からの距離、受け取り時間、パンの種類、評価順などを組み合わせて見つけやすくした検索画面です。" ctaLabel="気になるバッグを見る" ctaTo="/product-detail" />
        <Section title="フィルター">
          <div className="chip-row">
            <span className="chip">18:00以降</span>
            <span className="chip">駅から10分以内</span>
            <span className="chip">食パンあり</span>
            <span className="chip">評価4.7以上</span>
          </div>
        </Section>
      </div>
      <div>
        <Section title="検索結果">
          <div className="bread-grid">
            <BreadCard name="駅前しっとりセット" subtitle="北口ベーカリー" price="¥990" stat="徒歩4分" />
            <BreadCard name="夕方のやさしいパン箱" subtitle="青空パン店" price="¥990" stat="徒歩7分" />
          </div>
        </Section>
      </div>
    </div>
  )
}
