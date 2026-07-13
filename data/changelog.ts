export interface ChangelogEntry {
  date: string;
  note: string;
}

// 新しい変更ほど先頭に追加してください。
export const CHANGELOG: ChangelogEntry[] = [
  {
    date: '2026-07-13',
    note: '1対1マッチアップ検索、ロール固定表示、ダークモード、ホーム画面追加(PWA)、更新履歴を追加。',
  },
  {
    date: '2026-07-13',
    note: 'フレイヤ、ヴェンデッタ、ミズキを追加。マーシー/イラリー/バティストの表記を修正し、五十音順の並びを修正。',
  },
  {
    date: '2026-07-13',
    note: 'Hazard, Domina, Sierra, Shion, Emre, Anran, ウーヤン, ジェットパックキャットを追加。',
  },
  {
    date: '2026-07-13',
    note: '初回リリース。ヒーロー一覧・ティアリスト・カウンターピッカーを実装。',
  },
];

export const LAST_UPDATED = CHANGELOG[0].date;
