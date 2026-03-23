import { PageHero, Section } from '../components/ui'

export function RecommendPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="7. 友だちにおすすめ" title="気になるバッグをシェア" description="友だちや家族に990円バッグの内容と受け取り時間を送りやすくした紹介ページです。" ctaLabel="商品詳細へ" ctaTo="/product-detail" />
        <Section title="共有メッセージ">
          <div className="list-stack">
            <div className="list-row"><strong>紹介文</strong><span>このパンバッグ、朝ごはんにちょうど良さそう！</span></div>
            <div className="list-row"><strong>価格</strong><span>¥990</span></div>
            <div className="list-row"><strong>寄付</strong><span>うち3.9円がこどもスペースに届きます</span></div>
          </div>
        </Section>
      </div>
      <div>
        <Section title="共有先">
          <div className="list-stack">
            <div className="list-row"><strong>LINE</strong><span>ワンタップで送信</span></div>
            <div className="list-row"><strong>メール</strong><span>詳細リンクを添付</span></div>
            <div className="list-row"><strong>コピー</strong><span>紹介文をコピー</span></div>
          </div>
        </Section>
      </div>
    </div>
  )
}
