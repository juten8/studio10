import type { HairStyle } from '../types';

// Local ES-imported photorealistic salon portraits (100% matched, zero generic stock mismatches)
import shortCutImg from '../assets/images/counseling_short_natural_1797992118392.jpg';
import shortColorImg from '../assets/images/counseling_short_cool_1797992117336.jpg';
import shortPermImg from '../assets/images/counseling_short_cute_1797992120022.jpg';
import shortMakeupImg from '../assets/images/counseling_short_elegant_1797992118390.jpg';

import bobCutImg from '../assets/images/catalog_bob_cut_1797992885178.jpg';
import bobColorImg from '../assets/images/catalog_bob_color_1797992887874.jpg';
import bobPermImg from '../assets/images/catalog_bob_perm_1797992885444.jpg';
import bobMakeupImg from '../assets/images/catalog_bob_makeup_1797992888269.jpg';

import mediumColorImg from '../assets/images/counseling_medium_natural_1797992120849.jpg';
import mediumCutImg from '../assets/images/counseling_medium_cool_1797992123333.jpg';
import mediumPermImg from '../assets/images/counseling_medium_elegant_1797992122066.jpg';
import mediumMakeupImg from '../assets/images/counseling_medium_cute_1797992123508.jpg';

import longCutImg from '../assets/images/counseling_long_natural_1797992146015.jpg';
import longColorImg from '../assets/images/counseling_long_cool_1797992145773.jpg';
import longPermImg from '../assets/images/counseling_long_elegant_1797992142631.jpg';
import longMakeupImg from '../assets/images/counseling_long_cute_1797992144858.jpg';

import mensCutImg from '../assets/images/counseling_mens_natural_1797992144335.jpg';
import mensColorImg from '../assets/images/counseling_mens_cool_1797992143468.jpg';
import mensPermImg from '../assets/images/counseling_mens_cute_1797992144585.jpg';
import mensMakeupImg from '../assets/images/counseling_mens_elegant_1797992143114.jpg';

import mensKitsukeImg from '../assets/images/catalog_kitsuke_mens_1797992888130.jpg';

import { CATALOG_STYLE_SPECS } from './catalogMeta';

const CATALOG_IMAGE_MAP: Record<string, string> = {
  'color-short': shortColorImg,
  'color-bob': bobColorImg,
  'color-medium': mediumColorImg,
  'color-long': longColorImg,
  'color-mens': mensColorImg,

  'cut-short': shortCutImg,
  'cut-bob': bobCutImg,
  'cut-medium': mediumCutImg,
  'cut-long': longCutImg,
  'cut-mens': mensCutImg,

  'perm-short': shortPermImg,
  'perm-bob': bobPermImg,
  'perm-medium': mediumPermImg,
  'perm-long': longPermImg,
  'perm-mens': mensPermImg,

  'makeup-short': shortMakeupImg,
  'makeup-bob': bobMakeupImg,
  'makeup-medium': mediumMakeupImg,
  'makeup-long': longMakeupImg,
  'makeup-mens': mensMakeupImg,

  'kitsuke-short': '/assets/aistudio/image_69fe9ec5.png',
  'kitsuke-bob': '/assets/aistudio/image_fe0317b0.png',
  'kitsuke-medium': '/assets/aistudio/image_f1ee2dff.png',
  'kitsuke-long': '/assets/aistudio/image_e27a0606.png',
  'kitsuke-mens': mensKitsukeImg
};

const CUSTOMER_STYLING_ADVICE: Record<string, {
  desc: string;
  advice: string;
  benefits: [string, string, string];
}> = {
  'color-short': {
    desc: '赤みを抑えた洗練スモーキーグレージュで、ハンサムショートに柔らかな透明感をプラス。光に当たるたび立体的な毛流れが映える大人カラーです。',
    advice: '根元を軽く立ち上げるように乾かし、少量のバームを毛先になじませるだけで、抜け感のあるおしゃれな束感が完成します。',
    benefits: [
      '赤みや黄みを抑え、透明感のあるクールな印象に仕上がります',
      '首元がすっきり見えて、小顔効果とお洋服の着映えがアップ',
      '色落ちしても柔らかなベージュに変化してキレイが続きます'
    ]
  },
  'color-bob': {
    desc: '赤みをきれいに抑えたシアーオリーブベージュと、丸く艶やかに収まる肩上ボブの組み合わせ。ボブでも重たくならず、明るく透き通る印象に仕上がります。',
    advice: '上から優しくドライヤーを当ててツヤを出し、毛先にオイルを1滴なじませるだけで、サロン帰りのしっとりまとまりが復活します。',
    benefits: [
      '光に透ける透明感のあるカラーで、お肌がワントーン明るく見えます',
      '丸みのあるボブのラインが際立ち、頭の形もきれいに整います',
      '朝のブラッシングとオイルだけで、すぐにお出かけできます'
    ]
  },
  'color-medium': {
    desc: '肌なじみの良いサンドベージュとブラウンをブレンド。赤みや黄みをきれいに抑え、光が当たるとふんわり透けるような大人のツヤ髪に仕上げます。オフィスでも上品に映える万能カラーです。',
    advice: '毛先を軽く内巻きにするだけで、光を反射してきれいなツヤが出ます。仕上げにオイルを1滴なじませるとさらにしっとりまとまります。',
    benefits: [
      '透明感のあるカラーに仕上がり、肌色がワントーン明るく見えます',
      '根元が伸びてきても境目が自然で、キレイが長持ちします',
      '髪のパサつきを抑え、思わず触りたくなるなめらかな指通りに'
    ]
  },
  'color-long': {
    desc: '深みのあるダークアッシュグレージュが、ロングヘアに驚くほどのツヤと透明感をもたらします。暗めでも重たくならず、凛とした大人の美髪印象に。',
    advice: '毛先に向かって優しく手ぐしを通しながら乾かすだけで、天使の輪が輝くサラツヤの美ストレートに仕上がります。',
    benefits: [
      'ロング特有の重さを感じさせない透け感と圧倒的なツヤ感',
      '色持ちが良く、忙しい方でも落ち着いた上品トーンが長続き',
      '指通りがなめらかになり、風になびくたび美しいシルエットに'
    ]
  },
  'color-mens': {
    desc: '黒髪よりも柔らかく、派手になりすぎない絶妙なスモーキーダークアッシュ。シャープな2ブロックと相性抜群で、清潔感と都会的な垢抜け感を同時に叶えます。',
    advice: '前髪を軽く持ち上げながら乾かし、軽めのワックスを全体にさっとなじませるだけで、3分で爽やかな立体セットが決まります。',
    benefits: [
      'オフィスでも浮かず、光が当たるとさりげない透明感が映えます',
      'サイドをすっきり整えることで、お顔立ちが引き締まり好印象に',
      '毎朝のセット時間が短縮され、夕方まで崩れにくい爽やかさ'
    ]
  },
  'cut-short': {
    desc: '首筋がすっきり美しく見える、軽やかエアリーな大人ショート。乾かすだけで後頭部に自然な丸みが生まれ、360度どこから見てもバランスの良いシルエットに。',
    advice: '手ぐしで根元をふんわり起こしながら乾かし、毛先にほんの少しバームをなじませるだけで、軽やかな動きが出ます。',
    benefits: [
      '後頭部の絶壁をカバーして、横顔まで美しい小顔シルエットに',
      'ドライヤー時間が短くなり、忙しい朝もすぐ準備が完了します',
      '軽やかな薄め前髪が表情を明るく見せて、柔らかな印象に'
    ]
  },
  'cut-bob': {
    desc: '顎ラインでぷつっと綺麗に揃えた、旬のコンパクトタッセルボブ。艶やかなダークトーンが引き立ち、片耳にかけるだけでも洗練されたモード感を楽しめます。',
    advice: '乾かした後に少量のオイルを手になじませ、毛先を中心にすっと通すだけで、まとまりのあるツヤ感ラインが完成します。',
    benefits: [
      '顎ラインのコンパクトな収まりで、お顔がすっきり小さく見えます',
      'アイロンなしでもまとまりやすく、朝のスタイリングが簡単です',
      '片耳にかけたり外ハネにしたり、その日の気分で印象チェンジ'
    ]
  },
  'cut-medium': {
    desc: '鎖骨ラインで品よく収まるストレート美ラインのレイヤーミディアム。顔まわりを優しく沿う毛流れで、下ろしても結んでもバランス良く決まる万能スタイルです。',
    advice: '後ろから前へ手ぐしを通すように乾かし、顔まわりの毛先を後ろに軽く流すだけで、上品な小顔シルエットが整います。',
    benefits: [
      'お仕事や家事の時はきれいに結べて、顔まわりもおしゃれに残ります',
      '自然なストレートラインで、髪のツヤとまとまりが際立ちます',
      '朝の寝グセがつきにくく、さっと直すだけで上品に仕上がります'
    ]
  },
  'cut-long': {
    desc: 'お顔まわりに柔らかく流れるレイヤーを入れた韓国風くびれロング。重たくなりやすいロングヘアに軽やかな揺れ感を加え、乾かすだけで華やかにまとまります。',
    advice: '後ろから前に向かってドライヤーを当て、顔まわりの毛先をそっと外へ流すだけで、サロン帰りのくびれが再現できます。',
    benefits: [
      '朝のスタイリングが簡単になり、アイロンが苦手な方でもすぐ決まります',
      'お顔立ちをすっきりコンパクトに見せる嬉しい小顔効果',
      '重たい印象をなくし、ふんわり軽やかな女性らしい動きが出ます'
    ]
  },
  'cut-mens': {
    desc: '耳まわりと襟足をすっきり整えた、誰からも愛される王道ナチュラルマッシュ。清潔感と柔らかさを兼ね備え、スーツにもカジュアルにも自然になじみます。',
    advice: '全体を自然に乾かした後、軽く手ぐしで前髪を流すだけ。ワックスをつけてもつけなくても清潔感のある形が保てます。',
    benefits: [
      '毎朝のセットが3分で決まり、寝グセも直しやすい設計',
      'おでこや眉のバランスを整えて、爽やかで親しみやすい第一印象に',
      '伸びてきても形が崩れにくく、長く清潔感をキープできます'
    ]
  },
  'perm-short': {
    desc: 'ふんわり柔らかな丸みと空気感をまとったショートボブパーマ。ペタンとしやすいトップや直毛に優しいカールを添えて、大人可愛く明るい印象に仕上がります。',
    advice: '根元を軽く濡らしてタオルドライした後、ムースやバームを毛先からふんわり揉み込むだけで、可愛らしい動きが復活します。',
    benefits: [
      '乾かすだけで自然なボリュームが出て、頭の形がきれいに見えます',
      '朝のアイロンが不要になり、短時間で優しい印象が完成します',
      '明るいミルクティーカラーと合わさって、軽やかな抜け感を演出'
    ]
  },
  'perm-bob': {
    desc: '顎下〜首まわりで軽やかに外ハネ＆ゆるウェーブが弾む大人可愛いボブパーマ。コテで巻いたようなこなれた動きを、毎日の手ぐしだけで再現できます。',
    advice: '半分ほど乾かしたら少量のヘアオイルやバームを毛先に揉み込み、自然乾燥または弱風で整えるだけでおしゃれな仕上がりに。',
    benefits: [
      '毎朝のコテ巻き時間から解放され、忙しい朝に余裕が生まれます',
      '雨の日や湿気の多い季節でもカールが取れにくく、一日中キープ',
      '頬横の柔らかなウェーブが、お顔立ちを優しく小顔に見せます'
    ]
  },
  'perm-medium': {
    desc: '鎖骨でゆったり波打つ上品なS字ウェーブが魅力のエレガントミディアムパーマ。髪をいたわる優しい仕上がりで、毛先までしっとり柔らかな手触りが続きます。',
    advice: '根元を乾かした後に毛先を指先でくるくるねじって乾かすだけ。ひとつに結んでもふんわり華やかな印象になります。',
    benefits: [
      '手ぐしで簡単に上品なウェーブが再現でき、朝の支度が時短に',
      'カールの持ちが良く、お出かけやオフィスでずっと華やかな印象',
      'しっとり柔らかな質感で、パサつきを抑えた美しいツヤ髪へ'
    ]
  },
  'perm-long': {
    desc: '毎朝アイロンで巻かなくても、手ぐしでくるくる乾かすだけでサロン帰りのコテ巻きウェーブが復活。弾力とツヤのある大きなカールが長く持続します。',
    advice: '根元を先に乾かした後、毛先を指で外側へくるくるねじりながら乾かすだけ。ブラシもコテも不要で驚くほどきれいになります。',
    benefits: [
      '朝のスタイリングが簡単になり、毎日のコテ巻き時間がゼロに',
      '雨の日や湿気の多い季節でもカールが崩れにくく一日中キープ',
      '毛先までしっとり柔らかな手触りで、華やかなツヤが引き立ちます'
    ]
  },
  'perm-mens': {
    desc: '柔らかい丸みと波打ちウェーブが魅力の韓国風メンズマッシュパーマ。直毛で動きが出にくい髪質でも、さっと揉み込むだけでおしゃれな立体感が生まれます。',
    advice: '軽く湿らせた髪にバームや柔らかめのワックスをもみ込み、自然につまむだけでサロン帰りのこなれ波巻きが完成します。',
    benefits: [
      '直毛・硬い髪質でも、ふんわり柔らかな動きと束感が長持ちします',
      '朝のセット時間が大幅に短縮でき、不器用な方でも失敗しにくい',
      '優しく親しみやすい雰囲気になり、デートや普段使いに大人気'
    ]
  },
  'makeup-short': {
    desc: 'すっきり上品なコンパクトショートと、血色感を引き出すローズベージュメイクのトータル提案。大人らしい気品と透明感を同時に叶えます。',
    advice: 'お顔まわりのサイドバングを軽く流し、リップとチークをローズベージュで揃えると、洗練された統一感が一日中続きます。',
    benefits: [
      'ショートヘアの清潔感を活かした、気品あふれる大人メイクが分かります',
      'くすみを飛ばすツヤ肌仕上げで、お写真や照明の下でも美しく映えます',
      '崩れにくい丁寧な仕上げで、夕方まで安心してお出かけできます'
    ]
  },
  'makeup-bob': {
    desc: '艶やかに収まる顎丈ボブに、お肌を明るく見せるコーラルローズのパーソナルカラーメイクをコーディネート。自然体で輝く好印象ビューティを叶えます。',
    advice: 'ヘアオイルでボブのツヤを整え、頬の高い位置にふんわり血色感を乗せるだけで、お顔全体の明るさが際立ちます。',
    benefits: [
      '髪色とメイクの色味が調和し、自分に似合う王道バランスが見つかります',
      '透明感のあるうるおいツヤ肌で、写真映え・動画映えが格段にアップ',
      'ナチュラルなのに立体感が際立ち、大切な日やデートにもぴったり'
    ]
  },
  'makeup-medium': {
    desc: 'お一人おひとりの肌トーンに合わせ、艶ピンクベージュのミディアムヘアと美しく調和するトータルビューティをご提案。多幸感あふれるツヤ肌で特別な日を彩ります。',
    advice: '崩れにくいミスト仕上げで、夕方まで乾燥やマスク移りを防ぎます。メイク直しの時間が取れないイベント日でも安心です。',
    benefits: [
      'プロの視点で、自分の魅力が一番引き立つメイクと髪色が分かります',
      '透明感のあるツヤ肌仕上がりで、記念写真やお出かけがもっと楽しく',
      '長時間崩れにくく、一日中自信を持って笑顔で過ごせます'
    ]
  },
  'makeup-long': {
    desc: 'ほわほわゆる波のミルキーベージュロングと、透明感ベビーピンクの華やかメイクの組み合わせ。イベントや記念日の主役級オーラを引き出します。',
    advice: '揺れる毛先に軽いツヤスプレーをまとわせ、うるツヤリップを重ねると、写真の中で光が溶け込むような柔らかさが出ます。',
    benefits: [
      'ロングヘアの華やかさと透け感メイクが重なり、憧れの透明感に',
      '明るい表情が引き立つ血色カラーで、パーティーや撮影でひときわ映えます',
      '乾燥を防ぎながらツヤをキープして、帰り際まで可愛さ長持ち'
    ]
  },
  'makeup-mens': {
    desc: '知性と色気を兼ね備えたセンターパートと、お顔立ちを引き締める凛々しい眉スタイリングのメンズトータル提案。スーツ姿や記念撮影で抜群の信頼感を演出します。',
    advice: '前髪の根元を立ち上げて後ろへ流し、軽くツヤを整えるだけ。整った眉ラインが際立ち、清潔感のある男前印象に。',
    benefits: [
      'お顔立ちに合った自然な眉デザインで、第一印象の清潔感がアップ',
      'ビジネス・ブライダル・記念撮影など、大切な場面で堂々とした佇まいに',
      '毎朝の身だしなみ手順がとてもシンプルになり、時短にもつながります'
    ]
  },
  'kitsuke-short': {
    desc: '卒業式を晴れやかに彩る美シルエット袴と、ショート〜ボブでも華やかに映える和モダンヘアアレンジ。ブーツ・草履どちらにも合わせた動きやすい丈感で調整します。',
    advice: '壇上や階段でもつまずきにくい絶妙な丈バランスに仕上げるので、一日中安心して記念撮影やお祝いの時間を楽しめます。',
    benefits: [
      '苦しくなく歩きやすい丁寧な着付けで、長時間の式典も快適です',
      'ショートヘアでも和の髪飾りが華やかに映えるバランスをご提案',
      '足が長くすっきり見えるシルエットで、全身の立ち姿がとても上品に'
    ]
  },
  'kitsuke-bob': {
    desc: 'チャペルや大聖堂に映える純白サテンAラインのウェディングドレスと、上品なクラシカルシニヨン＆ロングベール。お一人おひとりの美しさを最大限に引き出します。',
    advice: 'お体に負担をかけない優しいフィッティングで、披露宴でのお食事やご歓談もリラックスしてお過ごしいただけます。',
    benefits: [
      '締め付け感がなく、挙式から披露宴まで笑顔でリラックスできます',
      'ウエスト位置が高く見え、360度どの角度からも美しい立ち姿に',
      'ティアラとロングベールの輝きが、最高の記念写真を華やかに彩ります'
    ]
  },
  'kitsuke-medium': {
    desc: '日本の婚礼の最高格式である正統白無垢と、清らかな花嫁和装ヘア＆綿帽子。シルクの上品な光沢とお顔立ちを引き立てる衿元で、格調高い花嫁姿を叶えます。',
    advice: '丁寧な立体補正により着崩れを防ぎつつ息苦しさを抑えるので、ご家族との歓談やお写真撮影をゆったり楽しめます。',
    benefits: [
      '長時間の神前式でも息苦しくならず、自然で美しい姿勢が保てます',
      '着崩れしにくいため、お写真撮影やお食事もリラックスして安心',
      'ご家族やゲストの方々から喜ばれる、品格あふれる花嫁姿に'
    ]
  },
  'kitsuke-long': {
    desc: '大人の門出を祝福する華やかな桜色振袖と、ロングヘアを活かした立体アレンジ＆花帯結び。お顔まわりを明るく見せる衿元の配色まで丁寧にコーディネートします。',
    advice: '式典から同窓会・お食事会まで崩れにくく快適な着付けで、後ろ姿の立体帯結びまでどの角度からも写真映え満点です。',
    benefits: [
      'お友達との長時間の式典やお食事でも苦しくならず笑顔がずっと続きます',
      '後ろ姿まで目を引く華やかな立体帯結びで、記念写真の主役に',
      '肌色がパッと明るく見える上品なコーディネートをご提案します'
    ]
  },
  'kitsuke-mens': {
    desc: '格式高い黒の紋付羽織袴に白羽織紐を合わせた正統派メンズ和装と、清潔感あるすっきりショートヘア＆眉セット。新郎様や成人式・記念撮影にふさわしい堂々とした佇まいに。',
    advice: '動きやすく着崩れしにくいお着付けで、挙式やお参り・ご家族との写真撮影も自然体でリラックスしてお楽しみいただけます。',
    benefits: [
      '凛々しい袴シルエットと爽やかなヘアセットで、堂々とした好印象に',
      '締め付けを抑えた快適な着付けで、長時間の行事もストレスフリー',
      'ご家族の記念写真や前撮りで、世代を問わず喜ばれる正統派スタイル'
    ]
  }
};

export const catalogStyles: HairStyle[] = CATALOG_STYLE_SPECS.map((spec) => {
  const copy = CUSTOMER_STYLING_ADVICE[spec.id];
  const img = CATALOG_IMAGE_MAP[spec.id];

  return {
    id: spec.id,
    title: {
      ja: spec.styleName,
      en: spec.styleName,
      zh: spec.styleName,
      ko: spec.styleName,
      fr: spec.styleName
    },
    category: spec.category,
    length: spec.length,
    tag: {
      ja: spec.tagLabel,
      en: spec.tagLabel,
      zh: spec.tagLabel,
      ko: spec.tagLabel,
      fr: spec.tagLabel
    },
    image: img,
    description: {
      ja: copy.desc,
      en: copy.desc,
      zh: copy.desc,
      ko: copy.desc,
      fr: copy.desc
    },
    toneColor: spec.toneHex,
    toneName: {
      ja: spec.toneName,
      en: spec.toneName,
      zh: spec.toneName,
      ko: spec.toneName,
      fr: spec.toneName
    },
    faceMatch: {
      ja: spec.faceMatch,
      en: spec.faceMatch,
      zh: spec.faceMatch,
      ko: spec.faceMatch,
      fr: spec.faceMatch
    },
    maintenanceLevel: {
      ja: spec.maintenanceNote,
      en: spec.maintenanceNote,
      zh: spec.maintenanceNote,
      ko: spec.maintenanceNote,
      fr: spec.maintenanceNote
    },
    stylingAdvice: {
      ja: copy.advice,
      en: copy.advice,
      zh: copy.advice,
      ko: copy.advice,
      fr: copy.advice
    },
    customerBenefits: {
      ja: [...copy.benefits],
      en: [...copy.benefits],
      zh: [...copy.benefits],
      ko: [...copy.benefits],
      fr: [...copy.benefits]
    },
    recommendedServiceIds: spec.recommendedServiceIds
  };
});
