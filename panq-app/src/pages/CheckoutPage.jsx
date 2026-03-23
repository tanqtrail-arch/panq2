import { Link } from 'react-router-dom'
import { PageHero, Section } from '../components/ui'

export function CheckoutPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="2. 購入確認" title="内容を確認して注文を確定" description="受け取り日時、バッグ内容、連絡先を見ながら、安心して注文を進められる購入確認ページです。" ctaLabel="受取確認へ" ctaTo="/pickup-confirmation" />
        <Section title="注文内容">
          <div className="list-stack">
            <div className="list-row"><strong>商品</strong><span>しっとり朝パンセット</span></div>
            <div className="list-row"><strong>価格</strong><span>¥990</span></div>
            <div className="list-row"><strong>寄付</strong><span>うち3.9円がこどもスペースに届きます</span></div>
            <div className="list-row"><strong>受け取り</strong><span>本日 18:00〜19:30</span></div>
          </div>
        </Section>
      </div>
      <div>
        <Section title="お支払い情報">
          <div className="list-stack">
            <div className="list-row"><strong>支払い方法</strong><span>カード **** 2088</span></div>
            <div className="list-row"><strong>連絡先</strong><span>panq@example.jp</span></div>
            <div className="list-row"><strong>通知</strong><span>受け取り前にお知らせ</span></div>
          </div>
        </Section>
        <Section title="注文操作">
          <div className="list-stack">
            <Link className="primary-btn" to="/pickup-confirmation">注文を確定する</Link>
            <Link className="primary-btn" to="/product-detail">商品詳細に戻る</Link>
          </div>
        </Section>
      </div>
    </div>
  )
}
