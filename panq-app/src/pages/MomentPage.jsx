import { PageHero, Section } from '../components/ui'

export function MomentPage() {
  return (
    <div className="page-grid">
      <div>
        <PageHero eyebrow="4. PanQ! Moment" title="パンとの時間を記録しよう" description="お気に入りの食べ方、焼き直しのコツ、朝のひと皿を残せるPanQ!専用のモーメント画面です。" ctaLabel="投稿をみる" ctaTo="/community" />
        <Section title="今日のモーメント">
          <div className="list-stack">
            <div className="list-row"><strong>はちみつトースト</strong><span>朝 7:30</span></div>
            <div className="list-row"><strong>ロールパンのサンド</strong><span>昼 12:10</span></div>
            <div className="list-row"><strong>家族で分けたパン皿</strong><span>夜 19:40</span></div>
          </div>
        </Section>
      </div>
      <div>
        <Section title="書き残す内容">
          <div className="list-stack">
            <div className="list-row"><strong>ひとこと</strong><span>やわらかくて朝にぴったり</span></div>
            <div className="list-row"><strong>おすすめの温め方</strong><span>軽く焼いて香りを引き立てる</span></div>
            <div className="list-row"><strong>共有範囲</strong><span>みんなのPanQ に公開</span></div>
          </div>
        </Section>
      </div>
    </div>
  )
}
